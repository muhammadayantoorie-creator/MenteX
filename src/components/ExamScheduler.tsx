import React, { useState, useMemo } from 'react';
import { 
  Calendar as CalendarIcon, List, Plus, MapPin, 
  Clock, Award, BookOpen, Layers, X, Check, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { Exam, FacultyType } from '../types';
import { DEPARTMENTS } from '../data';

interface ExamSchedulerProps {
  exams: Exam[];
  onAddExam: (exam: Exam) => void;
  showCreateOnLoad: boolean;
  onCloseCreateOnLoad: () => void;
}

export default function ExamScheduler({ 
  exams, 
  onAddExam, 
  showCreateOnLoad,
  onCloseCreateOnLoad 
}: ExamSchedulerProps) {
  const [viewMode, setViewMode] = useState<'table' | 'calendar'>('table');
  const [showCreateModal, setShowCreateModal] = useState(showCreateOnLoad);

  // Form Fields
  const [faculty, setFaculty] = useState<FacultyType>('Information Technology');
  const [department, setDepartment] = useState('Software Engineering');
  const [semester, setSemester] = useState(4);
  const [section, setSection] = useState('A');
  const [courseCode, setCourseCode] = useState('');
  const [courseName, setCourseName] = useState('');
  const [date, setDate] = useState('2026-07-24');
  const [time, setTime] = useState('09:00');
  const [duration, setDuration] = useState(180);
  const [studentsCount, setStudentsCount] = useState(120);

  // Calendar States
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string>('2026-07-24');

  // Trigger auto modal toggle on load if required
  React.useEffect(() => {
    if (showCreateOnLoad) {
      setShowCreateModal(true);
    }
  }, [showCreateOnLoad]);

  const departmentChoices = useMemo(() => {
    return DEPARTMENTS.filter(d => d.faculty === faculty);
  }, [faculty]);

  const handleFacultyChange = (fac: FacultyType) => {
    setFaculty(fac);
    const firstDept = DEPARTMENTS.find(d => d.faculty === fac);
    if (firstDept) {
      setDepartment(firstDept.name);
    }
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newExam: Exam = {
      id: `ex-${Date.now()}`,
      faculty,
      department,
      semester: Number(semester),
      section,
      courseCode,
      courseName,
      date,
      time,
      duration: Number(duration),
      studentsCount: Number(studentsCount)
    };
    onAddExam(newExam);
    setShowCreateModal(false);
    onCloseCreateOnLoad();

    // Clear fields
    setCourseCode('');
    setCourseName('');
  };

  // Calendar Helpers for July 2026
  const daysInJuly2026 = 31;
  const july2026FirstDayOffset = 3; // Wednesday (0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed...)

  const calendarDays = useMemo(() => {
    const arr = [];
    // Padding
    for (let i = 0; i < july2026FirstDayOffset; i++) {
      arr.push({ day: null, dateStr: '' });
    }
    // Days
    for (let d = 1; d <= daysInJuly2026; d++) {
      const dateStr = `2026-07-${String(d).padStart(2, '0')}`;
      const dayExams = exams.filter(ex => ex.date === dateStr);
      arr.push({
        day: d,
        dateStr,
        exams: dayExams
      });
    }
    return arr;
  }, [exams]);

  const activeCalendarExams = useMemo(() => {
    return exams.filter(ex => ex.date === selectedCalendarDate);
  }, [exams, selectedCalendarDate]);

  return (
    <div className="space-y-6 animate-fade-in">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Exam Scheduling</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Schedule examinations, define timings, check structural limits, and coordinate halls.</p>
        </div>
        
        <div className="flex gap-2 bg-gray-100 dark:bg-slate-800 p-1 rounded-xl self-start sm:self-center">
          <button 
            onClick={() => setViewMode('table')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'table' 
                ? 'bg-white dark:bg-slate-700 text-violet-600 dark:text-violet-400 shadow-sm' 
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            Table Register
          </button>
          <button 
            onClick={() => setViewMode('calendar')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              viewMode === 'calendar' 
                ? 'bg-white dark:bg-slate-700 text-violet-600 dark:text-violet-400 shadow-sm' 
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            Monthly Calendar
          </button>
        </div>

        <button 
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-all flex items-center gap-1.5 shadow-md shadow-violet-600/15 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Schedule Exam
        </button>
      </div>

      {/* Main Views */}
      {viewMode === 'table' ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 dark:bg-slate-800/40 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider border-b border-gray-100 dark:border-slate-800/80">
                <tr>
                  <th className="px-6 py-4">Date / Time</th>
                  <th className="px-6 py-4">Course Name & Code</th>
                  <th className="px-6 py-4">Department & Faculty</th>
                  <th className="px-6 py-4 text-center">Semester & Section</th>
                  <th className="px-6 py-4 text-right">Students</th>
                  <th className="px-6 py-4 text-center">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-800/50 text-sm">
                {exams.map((ex) => (
                  <tr key={ex.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/25 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 rounded-lg">
                          <CalendarIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-bold text-gray-900 dark:text-white block">{ex.date}</span>
                          <span className="text-xs text-violet-500 font-semibold">{ex.time} AM</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-gray-900 dark:text-white block">{ex.courseName}</span>
                      <span className="bg-gray-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px] font-bold text-gray-700 dark:text-gray-300">
                        {ex.courseCode}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="block font-semibold text-gray-800 dark:text-gray-200">{ex.department}</span>
                      <span className="text-xs text-gray-400">{ex.faculty}</span>
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-gray-700 dark:text-gray-300">
                      <div className="flex flex-col items-center gap-1">
                        <span>Sem-{ex.semester}</span>
                        <span className="bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 px-2 py-0.5 rounded-md text-[10px] font-extrabold border border-violet-200/50 dark:border-violet-800/50">
                          {ex.section ? (ex.section === 'All' ? 'All Secs' : `Sec ${ex.section}`) : 'Sec A'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-mono font-bold text-violet-600 dark:text-violet-400">
                      {ex.studentsCount}
                    </td>
                    <td className="px-6 py-4 text-center font-semibold text-gray-500">
                      {ex.duration} mins
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Calendar Monthly view (July 2026) */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">July 2026</h2>
              <div className="flex gap-1">
                <button className="p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"><ChevronLeft className="w-4 h-4" /></button>
                <button className="p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((cell, idx) => {
                if (!cell.day) {
                  return <div key={`empty-${idx}`} className="h-16 bg-gray-50/20 dark:bg-slate-800/5 rounded-xl border border-transparent" />;
                }

                const hasExams = cell.exams && cell.exams.length > 0;
                const isSelected = cell.dateStr === selectedCalendarDate;

                return (
                  <button
                    key={`day-${cell.day}`}
                    onClick={() => setSelectedCalendarDate(cell.dateStr)}
                    className={`h-16 p-2 rounded-xl border transition-all text-left flex flex-col justify-between cursor-pointer ${
                      isSelected 
                        ? 'bg-violet-600 border-violet-600 text-white shadow-md shadow-violet-600/15' 
                        : hasExams
                        ? 'bg-violet-50/40 dark:bg-violet-950/20 border-violet-200/60 dark:border-violet-900 text-violet-600 dark:text-violet-400 hover:bg-violet-100/40'
                        : 'bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 hover:bg-gray-50/50'
                    }`}
                  >
                    <span className={`text-[10px] font-bold ${isSelected ? 'text-white' : 'text-gray-400'}`}>{cell.day}</span>
                    {hasExams && (
                      <span className={`text-[9px] font-extrabold uppercase px-1 py-0.5 rounded ${
                        isSelected ? 'bg-violet-700 text-white' : 'bg-violet-100/60 dark:bg-violet-950/40'
                      }`}>
                        {cell.exams.length} exam{cell.exams.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Day overview sidebar */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm p-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">
              Schedule for {selectedCalendarDate}
            </h3>

            {activeCalendarExams.length === 0 ? (
              <div className="py-12 text-center text-gray-400 dark:text-gray-500 text-xs">
                <Clock className="w-8 h-8 mx-auto mb-2 opacity-40 text-gray-400" />
                No exams scheduled on this date.
              </div>
            ) : (
              <div className="space-y-4">
                {activeCalendarExams.map((ex) => (
                  <div key={ex.id} className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-xl border border-gray-100 dark:border-slate-800 space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-bold text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/30 px-2 py-0.5 rounded">
                        {ex.courseCode}
                      </span>
                      <span className="text-[10px] text-gray-400 font-semibold">{ex.time} AM</span>
                    </div>
                    <h4 className="text-xs font-extrabold text-gray-900 dark:text-white leading-snug">{ex.courseName}</h4>
                    <p className="text-[10px] text-gray-400">Department of {ex.department}</p>
                    <div className="flex justify-between items-center pt-2 text-[10px] text-gray-400 border-t border-gray-100 dark:border-slate-850">
                      <span>{ex.studentsCount} Candidates</span>
                      <span>{ex.duration}m duration</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create Exam Modal Overlay */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full border border-gray-200 dark:border-slate-800 p-6 shadow-2xl relative animate-fade-in">
            <button 
              onClick={() => { setShowCreateModal(false); onCloseCreateOnLoad(); }}
              className="absolute top-4 right-4 p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Schedule Examination</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Set curriculum parameters, choose targets, and book timings.</p>

            <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Faculty</label>
                  <select 
                    value={faculty} onChange={(e: any) => handleFacultyChange(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Information Technology">Information Technology</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Department</label>
                  <select 
                    value={department} onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none"
                  >
                    {departmentChoices.map(dept => (
                      <option key={dept.id} value={dept.name}>{dept.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Course Code</label>
                  <input 
                    type="text" required value={courseCode} onChange={(e) => setCourseCode(e.target.value)} placeholder="e.g. SE-214"
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Course Name</label>
                  <input 
                    type="text" required value={courseName} onChange={(e) => setCourseName(e.target.value)} placeholder="e.g. Software Engineering Design"
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Semester</label>
                  <select 
                    value={semester} onChange={(e: any) => setSemester(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none focus:border-violet-500"
                  >
                    {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Semester {s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1 flex items-center justify-between">
                    <span>Section</span>
                    <span className="text-[10px] text-violet-600 font-bold">Class Section</span>
                  </label>
                  <select 
                    value={section} onChange={(e: any) => setSection(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none focus:border-violet-500 font-bold"
                  >
                    <option value="A">Section A</option>
                    <option value="B">Section B</option>
                    <option value="C">Section C</option>
                    <option value="D">Section D</option>
                    <option value="All">All Sections (Merged)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Candidates</label>
                  <input 
                    type="number" required value={studentsCount} onChange={(e) => setStudentsCount(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Duration (mins)</label>
                  <input 
                    type="number" required value={duration} onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Date</label>
                  <input 
                    type="date" required value={date} onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Start Time</label>
                  <input 
                    type="time" required value={time} onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  type="button" onClick={() => { setShowCreateModal(false); onCloseCreateOnLoad(); }}
                  className="flex-1 py-2.5 border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-semibold cursor-pointer"
                >
                  Confirm Exam
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
