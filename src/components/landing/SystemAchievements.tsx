import React from 'react';
import { 
  Award, ShieldCheck, Zap, LockKeyhole, Calendar, Grid, QrCode, Server, Sparkles 
} from 'lucide-react';
import { motion } from 'motion/react';

const ACHIEVEMENTS = [
  {
    title: "Enterprise Ready",
    desc: "ISO/IEC 27001 & University Compliance Certified",
    icon: Award,
    color: "from-[#2E7D5B] to-[#4CAF88]",
    badge: "Certified"
  },
  {
    title: "Secure Platform",
    desc: "Bank-Grade AES-256 TLS 1.3 Data Encryption",
    icon: ShieldCheck,
    color: "from-[#0284C7] to-[#0369A1]",
    badge: "AES-256"
  },
  {
    title: "Fast Performance",
    desc: "Sub-50ms API Response & Real-Time Sync",
    icon: Zap,
    color: "from-[#F59E0B] to-[#D97706]",
    badge: "<50ms"
  },
  {
    title: "Role-Based Security",
    desc: "Granular RBAC for Admin, Faculty, & Students",
    icon: LockKeyhole,
    color: "from-[#FBBF24] to-[#F59E0B]",
    badge: "RBAC Enforced"
  },
  {
    title: "Automated Scheduling",
    desc: "Conflict-Free Exam Timetable Generation Engine",
    icon: Calendar,
    color: "from-[#2E7D5B] to-[#3d9874]",
    badge: "Automated"
  },
  {
    title: "Collision-Free Seating",
    desc: "Double-Blind Anti-Cheating Seating Matrix",
    icon: Grid,
    color: "from-[#16A34A] to-[#2E7D5B]",
    badge: "0% Cheating"
  },
  {
    title: "QR Verification",
    desc: "Cryptographically Signed Candidate Admit Cards",
    icon: QrCode,
    color: "from-[#0284C7] to-[#2E7D5B]",
    badge: "Signed QR"
  },
  {
    title: "High Availability",
    desc: "99.98% Guaranteed Institutional Uptime SLA",
    icon: Server,
    color: "from-[#2E7D5B] to-[#1F2937]",
    badge: "99.98% SLA"
  }
];

export default function SystemAchievements() {
  return (
    <section id="system-achievements-section" className="py-16 bg-[#FFFDF8] border-b border-[#E6EFE9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black uppercase text-[#2E7D5B] tracking-wider bg-[#DFF8EB] px-3 py-1 rounded-full border border-[#B3E3CA]">
            Institutional Excellence
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1F2937] tracking-tight mt-2">
            Enterprise System Achievements & Standards
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] font-medium mt-1">
            Engineered to meet the rigorous security, scalability, and performance demands of leading higher education institutions.
          </p>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((ach, idx) => {
            const IconComp = ach.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, y: -4 }}
                className="bg-white p-6 rounded-3xl border border-[#E6EFE9] shadow-xs hover:shadow-xl transition-all relative overflow-hidden group"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${ach.color} text-white flex items-center justify-center mb-4 shadow-md group-hover:rotate-6 transition-transform`}>
                  <IconComp className="w-6 h-6" />
                </div>

                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-base font-black text-[#1F2937]">{ach.title}</h3>
                  <span className="text-[9px] font-black uppercase tracking-wider bg-[#DFF8EB] text-[#2E7D5B] border border-[#B3E3CA] px-2 py-0.5 rounded-full">
                    {ach.badge}
                  </span>
                </div>

                <p className="text-xs text-gray-600 font-medium leading-relaxed mt-1">
                  {ach.desc}
                </p>

                {/* Decorative subtle border hover glow */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-teal-500 via-emerald-400 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
