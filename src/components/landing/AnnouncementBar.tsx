import React, { useState } from 'react';
import { 
  Bell, AlertTriangle, Calendar, FileText, CheckCircle2, Info, X, ChevronRight, ShieldAlert 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface AnnouncementItem {
  id: string;
  category: 'Schedule' | 'Seating' | 'Room Change' | 'Holiday' | 'Emergency' | 'Maintenance' | 'Result';
  title: string;
  date: string;
  urgent: boolean;
  details: string;
  author: string;
}

const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'a1',
    category: 'Schedule',
    title: 'Fall 2026 Terminal Exam Schedule Published for BS & MS Programs',
    date: 'July 22, 2026',
    urgent: true,
    details: 'The official date sheet for terminal examinations is now live in the Student and Faculty Portals. Please download your updated QR Admit Cards.',
    author: 'Office of Controller of Examinations'
  },
  {
    id: 'a2',
    category: 'Seating',
    title: 'Automated Seat Allocation Matrix Released for Block A & B',
    date: 'July 21, 2026',
    urgent: false,
    details: 'Collision-free seat assignments have been mapped for all morning and evening shifts. Check candidate room and seat row numbers.',
    author: 'Exam Steering Committee'
  },
  {
    id: 'a3',
    category: 'Room Change',
    title: 'Room Re-assignment: CS-301 shifted to Main Academic Block Hall 102',
    date: 'July 21, 2026',
    urgent: true,
    details: 'Due to lab maintenance, CS-301 (Data Structures) will now take place in Hall 102. Invigilator duties remain unchanged.',
    author: 'Registrar Office'
  },
  {
    id: 'a4',
    category: 'Holiday',
    title: 'Official Notice: Independence Day Holiday Observed on August 14',
    date: 'July 19, 2026',
    urgent: false,
    details: 'No examinations will be held on Independence Day. Postponed papers rescheduled for August 18.',
    author: 'University Secretariat'
  },
  {
    id: 'a5',
    category: 'Emergency',
    title: 'Urgent: QR Verification Mandatory at Gate 1 & Exam Halls',
    date: 'July 18, 2026',
    urgent: true,
    details: 'Students must produce physical or digital QR admit cards. Unverified candidates will not be granted hall entry.',
    author: 'Chief Security Officer'
  },
  {
    id: 'a6',
    category: 'Maintenance',
    title: 'System Maintenance Completed with Zero Downtime',
    date: 'July 17, 2026',
    urgent: false,
    details: 'Database indexing and automatic daily cloud backup verified successfully.',
    author: 'IT Infrastructure Division'
  },
  {
    id: 'a7',
    category: 'Result',
    title: 'Mid-Term Exam Evaluation Reports Released on Student Portal',
    date: 'July 15, 2026',
    urgent: false,
    details: 'Mid-term result slips and attendance transcripts are available for download.',
    author: 'Academic Council'
  }
];

export default function AnnouncementBar() {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<AnnouncementItem | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  return (
    <div className="bg-[#1E4D38] text-white border-b border-[#2E7D5B] relative z-30 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        
        {/* Left Ticker Label */}
        <div className="flex items-center gap-2 bg-[#F59E0B] text-slate-950 px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider shrink-0 shadow-xs">
          <Bell className="w-3.5 h-3.5 animate-bounce text-slate-950" />
          <span className="hidden sm:inline">Official Live Ticker:</span>
          <span className="sm:hidden">Notice:</span>
        </div>

        {/* Scrolling News Ticker Container */}
        <div 
          className="flex-1 overflow-hidden relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div 
            className={`flex items-center gap-8 text-xs font-medium whitespace-nowrap ${
              isPaused ? '' : 'animate-marquee'
            }`}
            style={{
              animation: isPaused ? 'none' : 'marquee 30s linear infinite'
            }}
          >
            {ANNOUNCEMENTS.concat(ANNOUNCEMENTS).map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                onClick={() => setSelectedAnnouncement(item)}
                className="inline-flex items-center gap-2 hover:text-[#FBBF24] transition-colors cursor-pointer group"
              >
                <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase border ${
                  item.urgent 
                    ? 'bg-rose-950 text-rose-200 border-rose-700' 
                    : 'bg-[#064E3B] text-[#A7F3D0] border-[#34D399]'
                }`}>
                  {item.category}
                </span>
                <span className="text-white group-hover:underline font-medium">{item.title}</span>
                <span className="text-emerald-200 font-mono">({item.date})</span>
                <ChevronRight className="w-3.5 h-3.5 text-emerald-300 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>
        </div>

        {/* Pause/Hover Indicator */}
        <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-slate-400 shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{isPaused ? 'Paused on hover' : 'Auto Scrolling'}</span>
        </div>

      </div>

      {/* Notice Detail Modal */}
      <AnimatePresence>
        {selectedAnnouncement && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white text-slate-900 rounded-3xl max-w-md w-full p-6 relative shadow-2xl border border-gray-200"
            >
              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase border ${
                  selectedAnnouncement.urgent
                    ? 'bg-rose-100 text-rose-900 border-rose-300'
                    : 'bg-[#DFF8EB] text-[#2E7D5B] border-[#B3E3CA]'
                }`}>
                  {selectedAnnouncement.category}
                </span>
                <span className="text-xs text-gray-400 font-mono">{selectedAnnouncement.date}</span>
              </div>

              <h3 className="text-lg font-black text-slate-900 mb-2 leading-snug">
                {selectedAnnouncement.title}
              </h3>

              <div className="bg-[#FFFDF8] p-4 rounded-2xl border border-[#E6EFE9] text-xs text-gray-700 font-medium leading-relaxed my-4">
                {selectedAnnouncement.details}
              </div>

              <div className="text-[11px] font-bold text-[#2E7D5B] border-t border-gray-100 pt-3 flex items-center justify-between">
                <span>Issued By: {selectedAnnouncement.author}</span>
                <span className="font-mono text-gray-400">Ref #NUTECH-2026</span>
              </div>

              <button
                onClick={() => setSelectedAnnouncement(null)}
                className="mt-5 w-full bg-[#4CAF88] hover:bg-[#3d9874] text-white text-xs font-bold py-2.5 rounded-xl cursor-pointer"
              >
                Close Notice
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
}
