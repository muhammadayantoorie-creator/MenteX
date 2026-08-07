import React from 'react';
import { 
  FileText, Calendar, Grid, Bell, Clock, CheckCircle2, ArrowRight 
} from 'lucide-react';

const RECENT_ITEMS = [
  {
    type: "Published Exam",
    title: "Terminal Exam Schedule for BS Computer Science (Fall 2026)",
    time: "10 mins ago",
    author: "Controller Office",
    icon: Calendar,
    badgeBg: "bg-[#DFF8EB] text-[#2E7D5B] border-[#B3E3CA]"
  },
  {
    type: "Seat Allocation",
    title: "Seating Matrix Generated for Block A Halls 101 to 108",
    time: "25 mins ago",
    author: "Seat Allocator Engine",
    icon: Grid,
    badgeBg: "bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]"
  },
  {
    type: "Latest Timetable",
    title: "Updated Shift Duty Roster for Faculty Proctors",
    time: "1 hour ago",
    author: "Registrar Office",
    icon: Clock,
    badgeBg: "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]"
  },
  {
    type: "Generated Report",
    title: "Institutional Attendance Summary PDF Exported",
    time: "2 hours ago",
    author: "System Audit Log",
    icon: FileText,
    badgeBg: "bg-[#FEF9C3] text-[#B45309] border-[#FDE047]"
  },
  {
    type: "Notification Sent",
    title: "Automated Email & WhatsApp Alerts Issued to 12,850 Students",
    time: "3 hours ago",
    author: "Notification Gateway",
    icon: Bell,
    badgeBg: "bg-[#E0F2FE] text-[#0369A1] border-[#7DD3FC]"
  }
];

export default function RecentUpdates() {
  return (
    <section id="recent-updates-section" className="py-16 bg-[#FFFDF8] border-b border-[#E6EFE9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-black uppercase text-[#2E7D5B] tracking-wider bg-[#DFF8EB] px-3 py-1 rounded-full border border-[#B3E3CA]">
              Live Activity Stream
            </span>
            <h2 className="text-2xl font-black text-[#1F2937] tracking-tight mt-1">
              Recent System Updates & Activity Feed
            </h2>
          </div>
          <span className="text-xs font-bold text-[#4B5563] font-mono">
            Auto-Syncing • Real-time
          </span>
        </div>

        <div className="space-y-3">
          {RECENT_ITEMS.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="bg-white hover:bg-[#F2FFF8] p-4 rounded-2xl border border-[#E6EFE9] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs hover:shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#DFF8EB] border border-[#B3E3CA] flex items-center justify-center text-[#2E7D5B] shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${item.badgeBg}`}>
                        {item.type}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400">{item.time}</span>
                    </div>
                    <h3 className="text-xs sm:text-sm font-black text-slate-900 mt-1">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold text-gray-500 shrink-0">
                  <span>Source: {item.author}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
