import React from 'react';
import { 
  Users, UserCheck, ShieldCheck, Grid, Calendar, FileText, QrCode, HelpCircle, ArrowRight 
} from 'lucide-react';

interface QuickAccessProps {
  onSelectRoleDemo: (role: 'Admin' | 'Student' | 'Teacher') => void;
  onScrollTo: (id: string) => void;
  onOpenHelpModal: () => void;
}

export default function QuickAccess({ onSelectRoleDemo, onScrollTo, onOpenHelpModal }: QuickAccessProps) {
  const cards = [
    {
      title: "Student Portal",
      desc: "Check Date Sheet, Seat Plan, & Download QR Admit Cards",
      icon: Users,
      action: () => { onSelectRoleDemo('Student'); onScrollTo('auth-portal'); },
      badge: "Student Persona"
    },
    {
      title: "Teacher Portal",
      desc: "Invigilation Duty Roster & Mobile QR Scanner",
      icon: UserCheck,
      action: () => { onSelectRoleDemo('Teacher'); onScrollTo('auth-portal'); },
      badge: "Faculty Persona"
    },
    {
      title: "Admin Portal",
      desc: "Full System Settings, Hall Matrix, & Duty Allocator",
      icon: ShieldCheck,
      action: () => { onSelectRoleDemo('Admin'); onScrollTo('auth-portal'); },
      badge: "Registrar Persona"
    },
    {
      title: "Seat Allocation",
      desc: "Collision-Free Anti-Cheating Seating Matrix",
      icon: Grid,
      action: () => { onScrollTo('campus-overview'); },
      badge: "Smart Matrix"
    },
    {
      title: "Timetable & Datesheet",
      desc: "Examination Schedules & Shift Shifts",
      icon: Calendar,
      action: () => { onScrollTo('academic-calendar-section'); },
      badge: "Schedule"
    },
    {
      title: "Reports & Analytics",
      desc: "Attendance Summaries & PDF Exports",
      icon: FileText,
      action: () => { onScrollTo('live-stats-section'); },
      badge: "Analytics"
    },
    {
      title: "QR Verification",
      desc: "Instant Candidate Admit Code Check-in",
      icon: QrCode,
      action: () => { onScrollTo('auth-portal'); },
      badge: "Verification"
    },
    {
      title: "Help Center",
      desc: "FAQs, User Manuals, & Support Desk",
      icon: HelpCircle,
      action: onOpenHelpModal,
      badge: "Documentation"
    }
  ];

  return (
    <section id="quick-access-section" className="py-16 bg-[#FFFDF8] border-b border-[#E6EFE9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-black uppercase text-[#2E7D5B] tracking-wider bg-[#DFF8EB] px-3 py-1 rounded-full border border-[#B3E3CA]">
            Navigation Hub
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1F2937] tracking-tight mt-2">
            Quick Access Portal Cards
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] font-medium mt-1">
            Direct 1-click access to portals, seating matrices, timetable schedules, and verification tools.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <button
                key={idx}
                onClick={card.action}
                className="bg-white p-5 rounded-2xl border border-[#E6EFE9] shadow-xs hover:shadow-lg hover:shadow-[#4CAF88]/15 hover:border-[#4CAF88]/50 hover:-translate-y-1 transition-all text-left flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#DFF8EB] text-[#2E7D5B] flex items-center justify-center group-hover:bg-[#4CAF88] group-hover:text-white transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-black uppercase bg-[#F2FFF8] text-[#2E7D5B] border border-[#B3E3CA] px-2 py-0.5 rounded">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-black text-[#1F2937] group-hover:text-[#4CAF88] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#4B5563] font-medium leading-relaxed mt-1">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E6EFE9] flex items-center justify-between text-xs font-bold text-[#4CAF88] group-hover:text-[#3d9874]">
                  <span>Open Portal</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
