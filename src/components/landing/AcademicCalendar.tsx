import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, ChevronLeft, ChevronRight, CheckCircle2, 
  Info, Clock, BookOpen, AlertCircle, Award, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface CalendarEvent {
  id: string;
  date: string; // e.g. "2026-08-01"
  day: number;
  month: string;
  title: string;
  category: 'Semester Start' | 'Mid Exams' | 'Final Exams' | 'Registration' | 'Result Announcement' | 'University Holiday' | 'Exam Week';
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
  location: string;
}

const ACADEMIC_EVENTS: CalendarEvent[] = [
  {
    id: 'e1',
    date: '2026-08-01',
    day: 1,
    month: 'Aug 2026',
    title: 'Fall 2026 Course Registration Opens',
    category: 'Registration',
    color: 'text-blue-800',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    description: 'Online student portal open for Fall 2026 elective course selection and fee voucher verification.',
    location: 'Student Self-Service Portal'
  },
  {
    id: 'e2',
    date: '2026-08-10',
    day: 10,
    month: 'Aug 2026',
    title: 'Fall Semester Commencement & Orientation',
    category: 'Semester Start',
    color: 'text-emerald-800',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    description: 'First official day of Fall 2026 academic classes across all undergraduate and postgraduate departments.',
    location: 'University Auditorium & Academic Blocks'
  },
  {
    id: 'e3',
    date: '2026-08-14',
    day: 14,
    month: 'Aug 2026',
    title: 'Independence Day National Holiday',
    category: 'University Holiday',
    color: 'text-rose-800',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    description: 'University closed in observance of Independence Day. No classes or examination shifts scheduled.',
    location: 'Nationwide Holiday'
  },
  {
    id: 'e4',
    date: '2026-09-15',
    day: 15,
    month: 'Sep 2026',
    title: 'Mid-Term Examinations Commencement',
    category: 'Mid Exams',
    color: 'text-amber-800',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    description: 'First shift of Mid-Term exams begins in Block A, B, and C. QR admit card inspection required at entry.',
    location: 'Examination Halls A-101 to C-304'
  },
  {
    id: 'e5',
    date: '2026-10-01',
    day: 1,
    month: 'Oct 2026',
    title: 'Mid-Term Result Slips Published',
    category: 'Result Announcement',
    color: 'text-purple-800',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    description: 'Controller of Examinations releases official verified mid-term transcripts on the portal.',
    location: 'Controller Portal'
  },
  {
    id: 'e6',
    date: '2026-11-20',
    day: 20,
    month: 'Nov 2026',
    title: 'Terminal Final Examination Week',
    category: 'Exam Week',
    color: 'text-teal-800',
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-200',
    description: 'Collision-free final exam week with automated seat matrices and invigilator duty allocations active.',
    location: 'All Campus Exam Halls'
  },
  {
    id: 'e7',
    date: '2026-12-05',
    day: 5,
    month: 'Dec 2026',
    title: 'Fall 2026 Final Terminal Examinations',
    category: 'Final Exams',
    color: 'text-indigo-800',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    description: 'Terminal degree examinations across Morning and Evening shifts. Official invigilation duty rosters enforced.',
    location: 'Central Exam Halls 101-210'
  }
];

export default function AcademicCalendar() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedEventModal, setSelectedEventModal] = useState<CalendarEvent | null>(null);

  const categories = ['All', 'Semester Start', 'Mid Exams', 'Final Exams', 'Registration', 'Result Announcement', 'University Holiday', 'Exam Week'];

  const filteredEvents = ACADEMIC_EVENTS.filter(
    e => selectedCategory === 'All' || e.category === selectedCategory
  );

  return (
    <section id="academic-calendar-section" className="py-16 bg-[#FFFDF8] border-b border-[#E6EFE9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FEF3C7] text-[#B45309] text-xs font-black px-3 py-1 rounded-full border border-[#FDE68A] uppercase tracking-wider mb-2">
              <CalendarIcon className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Institutional Schedule</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F2937] tracking-tight">
              Academic & Examination Calendar
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5563] font-medium mt-1">
              Key institutional dates, registration milestones, examination weeks, and holiday schedules.
            </p>
          </div>

          <span className="text-xs font-bold text-[#2E7D5B] bg-[#DFF8EB] px-3 py-1.5 rounded-xl border border-[#B3E3CA]">
            Academic Session 2026 – 2027
          </span>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#4CAF88] text-white shadow-xs'
                  : 'bg-gray-100 text-[#4B5563] hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Event Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <motion.div
              key={event.id}
              whileHover={{ y: -3 }}
              onClick={() => setSelectedEventModal(event)}
              className={`p-5 rounded-2xl border ${event.borderColor} ${event.bgColor} shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-gray-500">{event.month}</span>
                  <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase border bg-white ${event.color} ${event.borderColor}`}>
                    {event.category}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#E6EFE9] flex flex-col items-center justify-center shrink-0 shadow-2xs">
                    <span className="text-lg font-black text-[#1F2937] leading-none">{event.day}</span>
                    <span className="text-[9px] font-bold text-[#2E7D5B] uppercase">Day</span>
                  </div>
                  <div>
                    <h3 className="text-base font-black text-[#1F2937] group-hover:text-[#4CAF88] transition-colors leading-snug">
                      {event.title}
                    </h3>
                    <p className="text-xs text-[#4B5563] font-medium mt-1 line-clamp-2">
                      {event.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E6EFE9] flex items-center justify-between text-xs font-bold text-[#2E7D5B]">
                <span>Location: {event.location}</span>
                <span className="group-hover:translate-x-1 transition-transform">Click details →</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEventModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white text-[#1F2937] rounded-3xl max-w-md w-full p-6 relative shadow-2xl border border-[#E6EFE9]"
            >
              <button
                onClick={() => setSelectedEventModal(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-[#1F2937] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase border ${selectedEventModal.bgColor} ${selectedEventModal.color} ${selectedEventModal.borderColor}`}>
                {selectedEventModal.category}
              </span>

              <h3 className="text-xl font-black text-[#1F2937] mt-2 mb-1">
                {selectedEventModal.title}
              </h3>
              <p className="text-xs text-gray-500 font-mono mb-4">Date: {selectedEventModal.date} ({selectedEventModal.month})</p>

              <div className="bg-[#FFFDF8] p-4 rounded-2xl border border-[#E6EFE9] text-xs text-[#4B5563] font-medium leading-relaxed my-3 space-y-2">
                <p>{selectedEventModal.description}</p>
                <div className="pt-2 border-t border-[#E6EFE9] flex items-center justify-between font-bold text-[#1F2937]">
                  <span>Venue / Platform:</span>
                  <span className="text-[#2E7D5B]">{selectedEventModal.location}</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedEventModal(null)}
                className="mt-4 w-full bg-[#4CAF88] hover:bg-[#3d9874] text-white text-xs font-bold py-2.5 rounded-xl cursor-pointer"
              >
                Close Event Details
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
