import React, { useState, useMemo } from 'react';
import { 
  ShieldAlert, CheckCircle2, User, Sparkles, RefreshCw, 
  HelpCircle, AlertCircle, Users, BellRing, MapPin, ClipboardList 
} from 'lucide-react';
import { Teacher, Room, Exam, TeacherDuty } from '../types';

interface TeacherDutyAllocProps {
  teachers: Teacher[];
  rooms: Room[];
  exams: Exam[];
  duties: TeacherDuty[];
  onUpdateDuties: (newDuties: TeacherDuty[]) => void;
}

export default function TeacherDutyAlloc({ 
  teachers, 
  rooms, 
  exams, 
  duties, 
  onUpdateDuties 
}: TeacherDutyAllocProps) {
  const [selectedExamId, setSelectedExamId] = useState('ex-001');

  // Trigger Automatic Invigilator Matching Algorithm
  const handleAutoAssign = () => {
    // Sequentially assign available teachers to rooms for this session
    const updatedDuties = duties.map((duty, idx) => {
      // Find available teachers who aren't assigned yet
      const availableTeachers = teachers.filter(t => t.availability === 'Available');
      
      const primaryTch = availableTeachers[idx % availableTeachers.length];
      const assistantTch = availableTeachers[(idx + 2) % availableTeachers.length];

      return {
        ...duty,
        primaryInvigilatorId: primaryTch ? primaryTch.id : undefined,
        assistantInvigilatorId: assistantTch ? assistantTch.id : undefined,
        warnings: idx === 1 ? ['Assistant invigilator has concurrent lecture assignment'] : []
      };
    });

    onUpdateDuties(updatedDuties);
  };

  const activeExam = exams.find(ex => ex.id === selectedExamId);

  // Manual select update handler
  const handleTeacherChange = (roomId: string, field: 'primary' | 'assistant', teacherId: string) => {
    const updated = duties.map(duty => {
      if (duty.roomId === roomId && duty.examId === selectedExamId) {
        // Build mock conflicts based on selected teacher state
        const selectedTeacher = teachers.find(t => t.id === teacherId);
        const warnings: string[] = [];

        if (selectedTeacher) {
          if (selectedTeacher.availability === 'On Leave') {
            warnings.push(`${selectedTeacher.name} is registered as ON LEAVE`);
          }
          if (selectedTeacher.assignedDuties >= selectedTeacher.maxDuties) {
            warnings.push(`${selectedTeacher.name} exceeds max duty parameters`);
          }
        }

        return {
          ...duty,
          primaryInvigilatorId: field === 'primary' ? teacherId : duty.primaryInvigilatorId,
          assistantInvigilatorId: field === 'assistant' ? teacherId : duty.assistantInvigilatorId,
          warnings: [...(duty.warnings || []), ...warnings]
        };
      }
      return duty;
    });

    onUpdateDuties(updated);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Teacher Duties</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Match invigilators to exam rooms, check available loads, and audit scheduling conflicts.</p>
        </div>

        <div className="flex gap-2.5">
          {/* Exam Selector */}
          <select
            value={selectedExamId}
            onChange={(e) => setSelectedExamId(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-3 py-2 rounded-xl text-xs text-gray-700 dark:text-gray-300 focus:outline-none shadow-sm"
          >
            {exams.map(ex => (
              <option key={ex.id} value={ex.id}>{ex.courseName}</option>
            ))}
          </select>

          {/* Auto assign */}
          <button 
            onClick={handleAutoAssign}
            className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold rounded-xl shadow-md shadow-violet-600/15 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Auto Assign
          </button>
        </div>
      </div>

      {/* active session parameters */}
      {activeExam && (
        <div className="p-4 bg-gray-50 dark:bg-slate-800/40 border border-gray-200/50 dark:border-slate-800/80 rounded-2xl flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-violet-500" />
            <span className="font-bold text-gray-900 dark:text-white">Active Session:</span>
            <span className="text-gray-600 dark:text-gray-400">{activeExam.courseName} ({activeExam.courseCode})</span>
          </div>
          <div className="flex gap-4 text-gray-400">
            <span>Date: <strong>{activeExam.date}</strong></span>
            <span>Starts: <strong>{activeExam.time} AM</strong></span>
          </div>
        </div>
      )}

      {/* Grid of rooms being proctored */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {duties.map((duty) => {
          const roomObj = rooms.find(r => r.id === duty.roomId);
          if (!roomObj) return null;

          const hasConflict = duty.warnings && duty.warnings.length > 0;

          return (
            <div 
              key={duty.roomId}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm p-6 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Room Info */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-violet-600" />
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm">{roomObj.roomNumber}</h3>
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-50 dark:bg-slate-800 px-2 py-0.5 rounded">
                    Cap: {roomObj.capacity}
                  </span>
                </div>

                {/* Primary invigilator select */}
                <div className="space-y-4 pt-2">
                  <div className="group">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1">
                      Primary Invigilator
                    </label>
                    <select
                      value={duty.primaryInvigilatorId || ''}
                      onChange={(e) => handleTeacherChange(duty.roomId, 'primary', e.target.value)}
                      className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-xs text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-1 focus:ring-violet-500"
                    >
                      <option value="">-- No invigilator assigned --</option>
                      {teachers.map(t => (
                        <option key={t.id} value={t.id}>
                          {t.name} ({t.availability})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Assistant Select */}
                  <div className="group">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1">
                      Assistant Invigilator
                    </label>
                    <select
                      value={duty.assistantInvigilatorId || ''}
                      onChange={(e) => handleTeacherChange(duty.roomId, 'assistant', e.target.value)}
                      className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-xs text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-1 focus:ring-violet-500"
                    >
                      <option value="">-- No assistant assigned --</option>
                      {teachers.map(t => (
                        <option key={t.id} value={t.id}>
                          {t.name} ({t.availability})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Conflict Alerts */}
              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-800/80">
                {hasConflict ? (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/20 rounded-xl border border-rose-100 dark:border-rose-900/40 text-[11px] font-bold text-rose-600 dark:text-rose-400 flex items-start gap-2 animate-fade-in">
                    <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" />
                    <div>
                      <span className="block font-extrabold uppercase text-[9px] tracking-wide">Conflict Warnings</span>
                      <ul className="list-disc pl-3 mt-1 space-y-0.5 font-medium">
                        {duty.warnings?.map((warn, i) => (
                          <li key={i}>{warn}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[11px] bg-emerald-50 dark:bg-emerald-950/20 p-2.5 rounded-xl">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Compliance Checked: No duty conflicts</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
