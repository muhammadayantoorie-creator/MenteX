import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, X, Users, BookOpen, GraduationCap, MapPin, 
  Mail, Phone, Calendar, Clock, ChevronRight, CornerDownLeft, 
  Sparkles, CheckCircle2, Bookmark, Building, Eye, UserCheck, LayoutGrid
} from 'lucide-react';
import { Student, Teacher, Room, Exam } from '../types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  students: Student[];
  teachers: Teacher[];
  rooms: Room[];
  exams: Exam[];
  currentTab: string;
  onTabChange: (tabName: string) => void;
}

type SearchCategory = 'all' | 'students' | 'exams' | 'teachers' | 'rooms';

export default function SearchOverlay({
  isOpen,
  onClose,
  students,
  teachers,
  rooms,
  exams,
  currentTab,
  onTabChange
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SearchCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  // Detail preview state
  const [selectedItem, setSelectedItem] = useState<{
    type: 'student' | 'exam' | 'teacher' | 'room';
    data: any;
  } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  // Focus input on mount/open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setCategory('all');
      setSelectedItem(null);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
    }
  }, [isOpen]);

  // Handle outside click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Keyboard Navigation: Esc, ArrowUp, ArrowDown, Enter
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => Math.min(prev + 1, filteredResults.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredResults[selectedIndex]) {
          handleSelectItem(filteredResults[selectedIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, query, category, selectedIndex]);

  // Reset selected index when query or category changes
  useEffect(() => {
    setSelectedIndex(0);
    if (filteredResults.length > 0) {
      handleSelectItem(filteredResults[0], false); // Pre-select first item in preview
    } else {
      setSelectedItem(null);
    }
  }, [query, category]);

  // Scroll active item into view
  useEffect(() => {
    if (resultsContainerRef.current) {
      const activeEl = resultsContainerRef.current.querySelector('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  // Define searchable filters
  const searchNormalized = query.toLowerCase().trim();

  // 1. Student Search
  const matchingStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchNormalized) ||
    student.rollNumber.toLowerCase().includes(searchNormalized) ||
    student.department.toLowerCase().includes(searchNormalized) ||
    student.email.toLowerCase().includes(searchNormalized)
  ).map(s => ({
    id: `student-${s.id}`,
    title: s.name,
    subtitle: `${s.rollNumber} • ${s.department}`,
    tag: `Semester ${s.semester}`,
    type: 'student' as const,
    originalData: s,
    icon: Users,
    color: 'text-violet-500 bg-violet-50 dark:bg-violet-950/30'
  }));

  // 2. Exam Search
  const matchingExams = exams.filter(exam => 
    exam.courseName.toLowerCase().includes(searchNormalized) ||
    exam.courseCode.toLowerCase().includes(searchNormalized) ||
    exam.department.toLowerCase().includes(searchNormalized)
  ).map(e => ({
    id: `exam-${e.id}`,
    title: e.courseName,
    subtitle: `${e.courseCode} • ${e.department}`,
    tag: e.date,
    type: 'exam' as const,
    originalData: e,
    icon: BookOpen,
    color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30'
  }));

  // 3. Teacher Search
  const matchingTeachers = teachers.filter(teacher => 
    teacher.name.toLowerCase().includes(searchNormalized) ||
    teacher.email.toLowerCase().includes(searchNormalized) ||
    teacher.department.toLowerCase().includes(searchNormalized)
  ).map(t => ({
    id: `teacher-${t.id}`,
    title: t.name,
    subtitle: `${t.department} • ${t.email}`,
    tag: t.availability,
    type: 'teacher' as const,
    originalData: t,
    icon: GraduationCap,
    color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
  }));

  // 4. Room Search
  const matchingRooms = rooms.filter(room => 
    room.roomNumber.toLowerCase().includes(searchNormalized) ||
    room.building.toLowerCase().includes(searchNormalized)
  ).map(r => ({
    id: `room-${r.id}`,
    title: `Room ${r.roomNumber}`,
    subtitle: `${r.building} Building • Floor ${r.floor}`,
    tag: `Cap: ${r.capacity}`,
    type: 'room' as const,
    originalData: r,
    icon: MapPin,
    color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30'
  }));

  // Consolidate filtered results
  let filteredResults: Array<{
    id: string;
    title: string;
    subtitle: string;
    tag: string;
    type: 'student' | 'exam' | 'teacher' | 'room';
    originalData: any;
    icon: React.ComponentType<any>;
    color: string;
  }> = [];

  if (category === 'all') {
    filteredResults = [
      ...matchingStudents,
      ...matchingExams,
      ...matchingTeachers,
      ...matchingRooms
    ];
  } else if (category === 'students') {
    filteredResults = matchingStudents;
  } else if (category === 'exams') {
    filteredResults = matchingExams;
  } else if (category === 'teachers') {
    filteredResults = matchingTeachers;
  } else if (category === 'rooms') {
    filteredResults = matchingRooms;
  }

  // Handle select action (either on hover, click, or enter)
  const handleSelectItem = (item: typeof filteredResults[0], navigate: boolean = false) => {
    setSelectedItem({
      type: item.type,
      data: item.originalData
    });

    if (navigate) {
      // Switches current tab and closes the overlay
      let targetTab = '';
      if (item.type === 'student') targetTab = 'Student Management';
      else if (item.type === 'exam') targetTab = 'Exam Scheduling';
      else if (item.type === 'teacher') targetTab = 'Teacher Management';
      else if (item.type === 'room') targetTab = 'Room Management';

      if (targetTab) {
        onTabChange(targetTab);
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  const quickSuggestions = [
    { text: 'Software Engineering', cat: 'students' as const },
    { text: 'Room 402', cat: 'rooms' as const },
    { text: 'Advanced', cat: 'exams' as const },
    { text: 'Dr. Asif', cat: 'teachers' as const }
  ];

  return (
    <div 
      className="fixed inset-0 z-50 bg-slate-950/50 dark:bg-slate-950/70 backdrop-blur-xs flex items-start justify-center pt-20 px-4 pb-4 overflow-y-auto"
      onClick={handleBackdropClick}
    >
      <div 
        className="bg-white dark:bg-slate-900 border border-gray-200/80 dark:border-slate-800 w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col md:flex-row h-[550px] overflow-hidden animate-scale-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Left Side: Search Form and List */}
        <div className="flex-1 flex flex-col h-full border-r border-gray-100 dark:border-slate-800">
          
          {/* Top Search Bar Input row */}
          <div className="p-4 border-b border-gray-100 dark:border-slate-800/80 flex items-center gap-3">
            <Search className="w-5 h-5 text-gray-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search students, course codes, invigilators, locations..."
              className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-sm text-gray-800 dark:text-gray-150 outline-none"
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-1 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700/60 rounded-lg text-[9px] font-mono text-gray-400 font-bold">
              ESC
            </kbd>
          </div>

          {/* Categories Pill filters */}
          <div className="px-4 py-2.5 bg-gray-50/50 dark:bg-slate-900/50 border-b border-gray-100 dark:border-slate-850 flex flex-wrap items-center gap-1.5 overflow-x-auto">
            {(['all', 'students', 'exams', 'teachers', 'rooms'] as SearchCategory[]).map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap capitalize ${
                  category === cat
                    ? 'bg-violet-600 text-white shadow-xs'
                    : 'text-gray-500 hover:bg-gray-150/60 dark:text-gray-400 dark:hover:bg-slate-800'
                }`}
              >
                {cat === 'all' ? 'All Results' : cat}
              </button>
            ))}
          </div>

          {/* Scrollable Results container */}
          <div 
            ref={resultsContainerRef}
            className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar bg-white dark:bg-slate-900"
          >
            {filteredResults.length > 0 ? (
              filteredResults.map((result, idx) => {
                const ItemIcon = result.icon;
                const isHighlighted = idx === selectedIndex;
                return (
                  <div
                    key={result.id}
                    data-active={isHighlighted}
                    onMouseEnter={() => {
                      setSelectedIndex(idx);
                      handleSelectItem(result, false);
                    }}
                    onClick={() => handleSelectItem(result, true)}
                    className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all border ${
                      isHighlighted
                        ? 'bg-violet-500/5 border-violet-500/20 dark:bg-slate-800/60 dark:border-slate-700'
                        : 'bg-transparent border-transparent hover:bg-gray-50/50 dark:hover:bg-slate-800/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`p-2.5 rounded-xl shrink-0 ${result.color}`}>
                        <ItemIcon className="w-4 h-4" />
                      </div>
                      <div className="text-left min-w-0">
                        <h4 className="font-bold text-gray-900 dark:text-white text-xs truncate">
                          {result.title}
                        </h4>
                        <p className="text-[10px] text-gray-400 truncate">
                          {result.subtitle}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 px-1.5 py-0.5 rounded">
                        {result.tag}
                      </span>
                      {isHighlighted && (
                        <ChevronRight className="w-3.5 h-3.5 text-violet-500 animate-pulse" />
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-12 h-12 bg-gray-50 dark:bg-slate-800/80 rounded-full flex items-center justify-center text-gray-400 mb-3">
                  <Search className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-gray-800 dark:text-gray-200 text-xs">No entries match your search</h4>
                <p className="text-[11px] text-gray-400 max-w-xs mt-1">
                  Try refining your search terms or selecting a different directory category pill above.
                </p>
                
                {/* Suggestions triggers */}
                <div className="mt-4 flex flex-wrap gap-2 justify-center max-w-xs">
                  {quickSuggestions.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setQuery(sug.text);
                        setCategory(sug.cat);
                      }}
                      className="px-2 py-1 bg-violet-50/50 dark:bg-violet-950/10 hover:bg-violet-100/50 dark:hover:bg-slate-800 text-violet-600 dark:text-violet-400 text-[10px] font-bold rounded-lg border border-violet-100 dark:border-violet-900/30 cursor-pointer"
                    >
                      "{sug.text}"
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom status helper */}
          <div className="px-4 py-2 border-t border-gray-100 dark:border-slate-800/80 bg-gray-50/50 dark:bg-slate-900/50 text-[10px] text-gray-400 flex items-center justify-between font-medium">
            <div className="flex items-center gap-2">
              <CornerDownLeft className="w-3 h-3 text-violet-500" />
              <span>Press <strong className="text-gray-600 dark:text-gray-300">Enter</strong> to select and navigate</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>Navigate with</span>
              <span className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-1 py-0.5 rounded font-bold text-[9px]">↑↓</span>
            </div>
          </div>
        </div>

        {/* Right Side: High-fidelity Live Preview Pane */}
        <div className="hidden md:flex md:w-[340px] bg-[#FCFCFA] dark:bg-slate-950 p-6 flex-col justify-between h-full">
          {selectedItem ? (
            <div className="space-y-5 animate-fade-in text-left flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Heading with icon indicator */}
                <div className="flex items-center gap-2 pb-3 border-b border-gray-250/20">
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md tracking-wider ${
                    selectedItem.type === 'student' ? 'bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300' :
                    selectedItem.type === 'exam' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' :
                    selectedItem.type === 'teacher' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' :
                    'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300'
                  }`}>
                    {selectedItem.type} Details
                  </span>
                </div>

                {/* Main Identity card */}
                {selectedItem.type === 'student' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-violet-600/10">
                        {selectedItem.data.name.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-gray-900 dark:text-white leading-tight">{selectedItem.data.name}</h3>
                        <p className="text-[10px] text-gray-400 font-bold">{selectedItem.data.rollNumber}</p>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2 text-xs">
                      <div className="p-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl space-y-1.5">
                        <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-bold">Academic Profile</span>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Department:</span>
                          <span className="font-bold text-gray-800 dark:text-gray-200">{selectedItem.data.department}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Faculty:</span>
                          <span className="font-bold text-gray-800 dark:text-gray-200">{selectedItem.data.faculty}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Semester / Sect:</span>
                          <span className="font-bold text-gray-800 dark:text-gray-200">Sem {selectedItem.data.semester} • Section {selectedItem.data.section}</span>
                        </div>
                      </div>

                      <div className="p-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl space-y-1.5">
                        <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-bold">Contact Coordinates</span>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <Mail className="w-3.5 h-3.5 text-violet-500" />
                          <span className="truncate">{selectedItem.data.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <Phone className="w-3.5 h-3.5 text-violet-500" />
                          <span>{selectedItem.data.phone}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-3 py-1.5 rounded-xl font-bold text-[10px] w-fit border border-emerald-500/20">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Status: {selectedItem.data.status}</span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedItem.type === 'exam' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-amber-600/10">
                        {selectedItem.data.courseCode}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-gray-900 dark:text-white leading-tight">{selectedItem.data.courseName}</h3>
                        <p className="text-[10px] text-gray-400 font-bold">{selectedItem.data.department}</p>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2 text-xs">
                      <div className="p-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl space-y-1.5">
                        <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-bold">Session Slot Parameters</span>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <Calendar className="w-3.5 h-3.5 text-amber-500" />
                          <span>Date: <strong>{selectedItem.data.date}</strong></span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <Clock className="w-3.5 h-3.5 text-amber-500" />
                          <span>Time: <strong>{selectedItem.data.time}</strong></span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <Eye className="w-3.5 h-3.5 text-amber-500" />
                          <span>Duration: <strong>{selectedItem.data.duration} mins</strong></span>
                        </div>
                      </div>

                      <div className="p-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl space-y-1.5">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="text-gray-400 font-semibold">Scheduled Roster:</span>
                          <span className="font-bold text-amber-600 dark:text-amber-400">{selectedItem.data.studentsCount} Candidates</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] pt-1">
                          <span className="text-gray-400 font-semibold">Semester:</span>
                          <span className="font-bold text-gray-700 dark:text-gray-300">Semester {selectedItem.data.semester}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedItem.type === 'teacher' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-emerald-600/10">
                        {selectedItem.data.name.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-gray-900 dark:text-white leading-tight">{selectedItem.data.name}</h3>
                        <p className="text-[10px] text-gray-400 font-bold">{selectedItem.data.department}</p>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2 text-xs">
                      <div className="p-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl space-y-1.5">
                        <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-bold">Duty Workload Allocation</span>
                        <div className="flex justify-between text-[11px]">
                          <span className="text-gray-400">Assigned Duties:</span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">{selectedItem.data.assignedDuties} of {selectedItem.data.maxDuties} Slots</span>
                        </div>
                        
                        {/* Custom workload bar */}
                        <div className="w-full bg-gray-100 dark:bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                          <div 
                            className="bg-emerald-500 h-1.5 rounded-full"
                            style={{ width: `${(selectedItem.data.assignedDuties / selectedItem.data.maxDuties) * 100}%` }}
                          />
                        </div>
                      </div>

                      <div className="p-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl space-y-1.5">
                        <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-bold">Contact Coordinates</span>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <Mail className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="truncate">{selectedItem.data.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <Phone className="w-3.5 h-3.5 text-emerald-500" />
                          <span>{selectedItem.data.phone}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-3 py-1.5 rounded-xl font-bold text-[10px] w-fit border border-emerald-500/20">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Availability: {selectedItem.data.availability}</span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedItem.type === 'room' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md shadow-indigo-600/10">
                        R{selectedItem.data.roomNumber}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-sm text-gray-900 dark:text-white leading-tight">Room {selectedItem.data.roomNumber}</h3>
                        <p className="text-[10px] text-gray-400 font-bold">{selectedItem.data.building} Building</p>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2 text-xs">
                      <div className="p-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl space-y-2">
                        <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-bold">Physical Layout Coordinates</span>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Building Floor:</span>
                          <span className="font-bold text-gray-800 dark:text-gray-200">Floor {selectedItem.data.floor}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Maximum Capacity:</span>
                          <span className="font-bold text-gray-800 dark:text-gray-200">{selectedItem.data.capacity} Desks</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Current Occupied:</span>
                          <span className="font-bold text-indigo-600 dark:text-indigo-400">{selectedItem.data.occupiedSeats} Desks</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-xl font-bold text-[10px] w-fit border border-indigo-500/20">
                        <Building className="w-3.5 h-3.5" />
                        <span>Status: {selectedItem.data.status}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action trigger row */}
              <button
                onClick={() => {
                  let targetTab = '';
                  if (selectedItem.type === 'student') targetTab = 'Student Management';
                  else if (selectedItem.type === 'exam') targetTab = 'Exam Management';
                  else if (selectedItem.type === 'teacher') targetTab = 'Teacher Management';
                  else if (selectedItem.type === 'room') targetTab = 'Room Management';

                  if (targetTab) {
                    onTabChange(targetTab);
                    onClose();
                  }
                }}
                className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white text-[11px] font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-violet-600/15 transition-all mt-4"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Open In {selectedItem.type === 'student' ? 'Student Register' : selectedItem.type === 'exam' ? 'Exam Scheduler' : selectedItem.type === 'teacher' ? 'Teacher List' : 'Room Grid'}
              </button>
            </div>
          ) : (
            /* System Welcome State inside the Command Preview */
            <div className="h-full flex flex-col justify-between text-left">
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-gray-150/20">
                  <Sparkles className="w-4.5 h-4.5 text-violet-500 animate-pulse" />
                  <h3 className="font-extrabold text-xs text-gray-800 dark:text-white uppercase tracking-wider">MenteX Search Console</h3>
                </div>

                <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                  Select any record from the results stream to instantly review academic details, schedules, parameters, and coordinates.
                </p>

                <div className="space-y-2.5 pt-2">
                  <div className="p-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl">
                    <span className="text-[9px] uppercase tracking-wider text-violet-600 dark:text-violet-400 block font-bold mb-1">Search Keywords</span>
                    <ul className="text-[10px] text-gray-500 dark:text-gray-400 space-y-1 list-disc list-inside">
                      <li>Use <strong className="text-gray-600 dark:text-gray-300">"SE-314"</strong> for course codes</li>
                      <li>Use <strong className="text-gray-600 dark:text-gray-300">"Room 402"</strong> for exam halls</li>
                      <li>Use student names like <strong className="text-gray-600 dark:text-gray-300">"Ahmad"</strong></li>
                    </ul>
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl">
                    <span className="text-[9px] uppercase tracking-wider text-violet-600 dark:text-violet-400 block font-bold mb-1">Interactive Keys</span>
                    <div className="space-y-1.5 text-[10px] text-gray-500 dark:text-gray-400 font-semibold">
                      <div className="flex justify-between">
                        <span>Navigate list:</span>
                        <kbd className="px-1 py-0.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded text-[8px] font-mono font-bold text-gray-400">↑↓</kbd>
                      </div>
                      <div className="flex justify-between">
                        <span>Choose entry:</span>
                        <kbd className="px-1 py-0.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded text-[8px] font-mono font-bold text-gray-400">Enter</kbd>
                      </div>
                      <div className="flex justify-between">
                        <span>Dismiss overlay:</span>
                        <kbd className="px-1 py-0.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded text-[8px] font-mono font-bold text-gray-400">Esc</kbd>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3.5 bg-violet-600/5 dark:bg-slate-900 border border-violet-500/10 dark:border-slate-800 rounded-2xl flex items-center gap-2.5">
                <Bookmark className="w-5 h-5 text-violet-500 shrink-0" />
                <div className="text-[10px] leading-tight">
                  <span className="block font-bold text-gray-800 dark:text-white">Active Database Directory</span>
                  <span className="text-gray-400 font-bold">{students.length} Students • {exams.length} Exams scheduled</span>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
