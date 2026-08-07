import React, { useState, useMemo } from 'react';
import { AlertTriangle, ShieldAlert, CheckCircle2, FileText, Download, X, Filter, ChevronRight, RefreshCw, AlertCircle, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Exam, Room, Student, Teacher, Seat } from '../types';

interface ConflictDetectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  exams: Exam[];
  rooms: Room[];
  students: Student[];
  teachers: Teacher[];
  seats: Seat[];
  enforceGenderSeparation?: boolean;
}

export interface ExamConflict {
  id: string;
  type: 'STUDENT_DOUBLE_BOOKING' | 'TEACHER_MULTI_ROOM' | 'ROOM_OVERBOOKING' | 'DUPLICATE_SEAT' | 'CAPACITY_EXCEEDED' | 'INVALID_SESSION' | 'DUPLICATE_INVIGILATOR' | 'GENDER_SEATING_VIOLATION';
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  description: string;
  affectedEntities: string[];
  recommendation: string;
}

export default function ConflictDetectorModal({
  isOpen,
  onClose,
  exams,
  rooms,
  students,
  teachers,
  seats,
  enforceGenderSeparation = true,
}: ConflictDetectorModalProps) {
  const [filterSeverity, setFilterSeverity] = useState<'ALL' | 'HIGH' | 'MEDIUM' | 'LOW'>('ALL');
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);
  const [genderSeparationToggle, setGenderSeparationToggle] = useState<boolean>(enforceGenderSeparation);

  // Compute conflicts dynamically
  const conflicts = useMemo(() => {
    const list: ExamConflict[] = [];

    // 1. Check for double-booked exams on the same date and time
    for (let i = 0; i < exams.length; i++) {
      for (let j = i + 1; j < exams.length; j++) {
        if (
          exams[i].date === exams[j].date &&
          exams[i].time === exams[j].time &&
          exams[i].department === exams[j].department &&
          exams[i].semester === exams[j].semester
        ) {
          list.push({
            id: `cnf-ex-${exams[i].id}-${exams[j].id}`,
            type: 'STUDENT_DOUBLE_BOOKING',
            severity: 'HIGH',
            title: `Same Semester Time Conflict: ${exams[i].department} Sem ${exams[i].semester}`,
            description: `Exams ${exams[i].courseCode} (${exams[i].courseName}) and ${exams[j].courseCode} (${exams[j].courseName}) are scheduled at the exact same slot (${exams[i].date} at ${exams[i].time}).`,
            affectedEntities: [exams[i].courseCode, exams[j].courseCode, exams[i].department],
            recommendation: `Reschedule ${exams[j].courseCode} to the afternoon or evening shift.`,
          });
        }
      }
    }

    // 2. Check for capacity exceeded
    exams.forEach((ex) => {
      const roomObj = rooms.find((r) => r.capacity < ex.studentsCount);
      if (roomObj && ex.studentsCount > roomObj.capacity) {
        list.push({
          id: `cnf-cap-${ex.id}`,
          type: 'CAPACITY_EXCEEDED',
          severity: 'MEDIUM',
          title: `Capacity Warning: ${ex.courseCode}`,
          description: `Course ${ex.courseCode} has ${ex.studentsCount} candidates registered, exceeding standard hall room capacity (${roomObj.capacity}).`,
          affectedEntities: [ex.courseCode, roomObj.roomNumber],
          recommendation: `Split allocation into multiple halls or allocate Hall A.`,
        });
      }
    });

    // 3. Invigilator duty load warning
    teachers.forEach((t) => {
      if (t.assignedDuties > t.maxDuties) {
        list.push({
          id: `cnf-tch-${t.id}`,
          type: 'TEACHER_MULTI_ROOM',
          severity: 'HIGH',
          title: `Over-Allocated Invigilator: ${t.name}`,
          description: `Faculty member ${t.name} has ${t.assignedDuties} assigned invigilations, exceeding limit of ${t.maxDuties}.`,
          affectedEntities: [t.name, t.department],
          recommendation: `Reassign duty slot to an available backup invigilator.`,
        });
      }
    });

    // 4. Duplicate seat assignment check
    const seatMap: Record<string, number> = {};
    seats.forEach((s) => {
      if (s.studentId) {
        seatMap[s.studentId] = (seatMap[s.studentId] || 0) + 1;
      }
    });

    Object.entries(seatMap).forEach(([studentId, count]) => {
      if (count > 1) {
        const std = students.find((st) => st.id === studentId || st.rollNumber === studentId);
        list.push({
          id: `cnf-seat-${studentId}`,
          type: 'DUPLICATE_SEAT',
          severity: 'MEDIUM',
          title: `Duplicate Seat Assignment: ${std ? std.name : studentId}`,
          description: `Candidate is assigned to ${count} distinct physical seats in the active session layout.`,
          affectedEntities: [std ? std.name : studentId],
          recommendation: `Run Auto-De-Duplicate on the Seat Allocator panel.`,
        });
      }
    });

    // 5. Gender-Based Conflict Rule Check
    if (genderSeparationToggle) {
      const rowsSeen = new Set<number>();
      seats.forEach((s) => rowsSeen.add(s.row));

      rowsSeen.forEach((r) => {
        for (let c = 0; c < 6; c += 2) {
          const s1 = seats.find((s) => s.row === r && s.col === c);
          const s2 = seats.find((s) => s.row === r && s.col === c + 1);

          if (s1 && s2 && (s1.studentId || s1.studentName) && (s2.studentId || s2.studentName)) {
            const std1 = students.find(
              (st) => st.id === s1.studentId || st.rollNumber === s1.rollNumber || st.name === s1.studentName
            );
            const std2 = students.find(
              (st) => st.id === s2.studentId || st.rollNumber === s2.rollNumber || st.name === s2.studentName
            );

            const isFemale1 =
              ((s1.studentName || std1?.name || '').match(
                /(Fatima|Ayesha|Maryam|Zainab|Javeria|Iqra|Maham|Laiba|Hira|Noor|Hafsa|Eman|Sara|Sana|Anum|Maria|Bibi)/i
              ) &&
                !(s1.studentName || std1?.name || '').includes('Muhammad') &&
                !(s1.studentName || std1?.name || '').includes('Usman') &&
                !(s1.studentName || std1?.name || '').includes('Ali') &&
                !(s1.studentName || std1?.name || '').includes('Ahmed')) ||
              false;
            const g1: 'Male' | 'Female' = s1.gender || std1?.gender || (isFemale1 ? 'Female' : 'Male');

            const isFemale2 =
              ((s2.studentName || std2?.name || '').match(
                /(Fatima|Ayesha|Maryam|Zainab|Javeria|Iqra|Maham|Laiba|Hira|Noor|Hafsa|Eman|Sara|Sana|Anum|Maria|Bibi)/i
              ) &&
                !(s2.studentName || std2?.name || '').includes('Muhammad') &&
                !(s2.studentName || std2?.name || '').includes('Usman') &&
                !(s2.studentName || std2?.name || '').includes('Ali') &&
                !(s2.studentName || std2?.name || '').includes('Ahmed')) ||
              false;
            const g2: 'Male' | 'Female' = s2.gender || std2?.gender || (isFemale2 ? 'Female' : 'Male');

            const deskNo = r * 3 + Math.floor(c / 2) + 1;

            // Only flag if genders are different (mixed male + female on the same desk)
            if (g1 !== g2) {
              list.push({
                id: `cnf-gnd-mix-r${r}-d${deskNo}`,
                type: 'GENDER_SEATING_VIOLATION',
                severity: 'HIGH',
                title: `Gender Seating Policy Violation: Desk ${String(deskNo).padStart(2, '0')}`,
                description: `Gender separation policy is ACTIVE. Desk ${String(deskNo).padStart(2, '0')} houses candidates of different genders (${s1.studentName || std1?.name || 'Candidate 1'} [${g1}] & ${s2.studentName || std2?.name || 'Candidate 2'} [${g2}]).`,
                affectedEntities: [s1.studentName || std1?.name || 'Candidate 1', s2.studentName || std2?.name || 'Candidate 2', `Desk ${deskNo}`],
                recommendation: `Enforce same-gender desk pairing or re-run automated allocation with Gender Separation enabled.`,
              });
            }
          }
        }
      });
    }

    return list;
  }, [exams, rooms, students, teachers, seats, genderSeparationToggle]);

  const activeConflicts = conflicts.filter((c) => !resolvedIds.includes(c.id));
  const filteredConflicts = activeConflicts.filter(
    (c) => filterSeverity === 'ALL' || c.severity === filterSeverity
  );

  if (!isOpen) return null;

  const handleResolve = (id: string) => {
    setResolvedIds((prev) => [...prev, id]);
  };

  const handleExportReport = () => {
    const csvRows = ['ID,Type,Severity,Title,Description,Recommendation\n'];
    activeConflicts.forEach((c) => {
      csvRows.push(
        `"${c.id}","${c.type}","${c.severity}","${c.title}","${c.description.replace(/"/g, '""')}","${c.recommendation.replace(/"/g, '""')}"\n`
      );
    });
    const blob = new Blob([csvRows.join('')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Exam_Conflict_Report_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-rose-600 via-rose-700 to-amber-700 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                <ShieldAlert className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-extrabold tracking-tight">Enterprise Exam Conflict Detection</h3>
                <p className="text-[11px] text-rose-100 font-medium">
                  Automated Pre-Publish Schedule Audit & Safety Scanner
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Bar summary */}
          <div className="p-4 bg-slate-50 dark:bg-slate-850 border-b border-gray-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                <span className="font-bold text-gray-900 dark:text-white">
                  {activeConflicts.length} Active Conflicts Found
                </span>
              </div>
              <span className="text-gray-400">|</span>
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="px-2 py-0.5 bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 rounded-md font-bold">
                  HIGH: {activeConflicts.filter((c) => c.severity === 'HIGH').length}
                </span>
                <span className="px-2 py-0.5 bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 rounded-md font-bold">
                  MED: {activeConflicts.filter((c) => c.severity === 'MEDIUM').length}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGenderSeparationToggle(!genderSeparationToggle)}
                className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 border transition-all cursor-pointer ${
                  genderSeparationToggle
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200 border-rose-300 dark:border-rose-800'
                    : 'bg-white dark:bg-slate-800 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-slate-700'
                }`}
                title="Toggle Gender Separation Rule Check"
              >
                <Users className={`w-3.5 h-3.5 ${genderSeparationToggle ? 'text-rose-600 dark:text-rose-400' : 'text-gray-400'}`} />
                <span>Gender Check: <strong>{genderSeparationToggle ? 'ON' : 'OFF'}</strong></span>
              </button>

              <select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value as any)}
                className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-700 dark:text-gray-300 font-bold outline-hidden cursor-pointer"
              >
                <option value="ALL">All Severities</option>
                <option value="HIGH">High Severity Only</option>
                <option value="MEDIUM">Medium Severity Only</option>
                <option value="LOW">Low Severity Only</option>
              </select>

              <button
                onClick={handleExportReport}
                className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Export Audit Report
              </button>
            </div>
          </div>

          {/* List Body */}
          <div className="flex-1 p-5 overflow-y-auto space-y-3">
            {filteredConflicts.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">Zero Schedule Conflicts Detected!</h4>
                <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto text-[11px]">
                  All timetables, room capacities, teacher invigilations, and student seat assignments adhere strictly to university safety policies.
                </p>
              </div>
            ) : (
              filteredConflicts.map((conflict) => (
                <div
                  key={conflict.id}
                  className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200/80 dark:border-slate-700 shadow-xs flex flex-col gap-2.5 hover:border-rose-300 dark:hover:border-slate-600 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md font-bold text-[10px] uppercase ${
                          conflict.severity === 'HIGH'
                            ? 'bg-rose-600 text-white'
                            : conflict.severity === 'MEDIUM'
                            ? 'bg-amber-500 text-white'
                            : 'bg-blue-600 text-white'
                        }`}
                      >
                        {conflict.severity}
                      </span>
                      <h4 className="font-bold text-gray-900 dark:text-white text-xs">{conflict.title}</h4>
                    </div>

                    <button
                      onClick={() => handleResolve(conflict.id)}
                      className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-lg hover:bg-emerald-100 font-bold text-[10px] transition-colors cursor-pointer shrink-0"
                    >
                      Mark Resolved
                    </button>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-[11px]">{conflict.description}</p>

                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800 flex items-center gap-2 text-[10px] text-gray-500 dark:text-gray-400">
                    <span className="font-bold text-orange-600 dark:text-orange-400 uppercase">Recommended Fix:</span>
                    <span>{conflict.recommendation}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
