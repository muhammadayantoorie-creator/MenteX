import React, { useState, useEffect } from 'react';
import { 
  Activity, Calendar, Clock, Users, UserCheck, UserX, 
  Building2, Grid, QrCode, FileText, CheckCircle2, ShieldAlert, RefreshCw, Zap
} from 'lucide-react';
import { motion } from 'motion/react';
import { Language, Dictionary } from './LanguageContext';

interface LiveStatsProps {
  language: Language;
}

export default function LiveStats({ language }: LiveStatsProps) {
  const [activeShift, setActiveShift] = useState<'All' | 'Morning' | 'Evening'>('All');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Simulated live pulse update
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  return (
    <section id="live-stats-section" className="py-16 bg-[#F2FFF8]/60 border-b border-[#E6EFE9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#DFF8EB] text-[#2E7D5B] text-xs font-black px-3 py-1 rounded-full border border-[#B3E3CA] uppercase tracking-wider mb-2">
              <span className="w-2 h-2 bg-[#4CAF88] rounded-full animate-ping" />
              <span>Live Examination Operations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F2937] tracking-tight">
              Live Examination Statistics Dashboard
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5563] font-medium mt-1">
              Real-time synchronization across candidate check-ins, invigilator presence, hall utilization, and system uptime.
            </p>
          </div>

          {/* Shift Filter & Manual Refresh */}
          <div className="flex items-center gap-3">
            <div className="bg-gray-100 p-1 rounded-2xl flex items-center gap-1 border border-[#E6EFE9]">
              {(['All', 'Morning', 'Evening'] as const).map((shift) => (
                <button
                  key={shift}
                  onClick={() => setActiveShift(shift)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeShift === shift
                      ? 'bg-[#4CAF88] text-white shadow-xs'
                      : 'text-[#4B5563] hover:text-[#1F2937]'
                  }`}
                >
                  {shift} Shift
                </button>
              ))}
            </div>

            <button
              onClick={handleRefresh}
              className="p-2.5 bg-white hover:bg-[#DFF8EB] text-[#2E7D5B] rounded-xl border border-[#E6EFE9] transition-all cursor-pointer shadow-xs"
              title="Sync Statistics"
              aria-label="Sync Statistics"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Primary 14 Metric Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-4">
          
          {[
            { label: "Today's Exams", value: activeShift === 'Morning' ? "8" : activeShift === 'Evening' ? "6" : "14", unit: "Active Papers", icon: Calendar, color: "text-[#B45309]", bg: "bg-[#FEF9C3]" },
            { label: "Morning Shift", value: "8", unit: "08:30 – 11:30 AM", icon: Clock, color: "text-[#D97706]", bg: "bg-[#FEF3C7]" },
            { label: "Evening Shift", value: "6", unit: "02:00 – 05:00 PM", icon: Clock, color: "text-[#D97706]", bg: "bg-[#FEF3C7]" },
            { label: "Students Registered", value: "12,850", unit: "Total Candidates", icon: Users, color: "text-[#2E7D5B]", bg: "bg-[#DFF8EB]" },
            { label: "Students Checked In", value: activeShift === 'Evening' ? "5,120" : "11,420", unit: "Verified Pass", icon: UserCheck, color: "text-[#2E7D5B]", bg: "bg-[#DFF8EB]" },
            { label: "Students Absent", value: "142", unit: "Excused / Flagged", icon: UserX, color: "text-rose-700", bg: "bg-rose-50" },
            { label: "Teachers Assigned", value: "240", unit: "Invigilators", icon: Users, color: "text-[#D97706]", bg: "bg-[#FEF3C7]" },
            { label: "Teachers Present", value: "238", unit: "On Duty", icon: CheckCircle2, color: "text-[#D97706]", bg: "bg-[#FEF3C7]" },
            { label: "Exam Rooms Active", value: "38", unit: "Halls Mapped", icon: Building2, color: "text-[#15803D]", bg: "bg-[#DCFCE7]" },
            { label: "Seat Utilization", value: "88.4%", unit: "Collision Free", icon: Grid, color: "text-[#15803D]", bg: "bg-[#DCFCE7]" },
            { label: "QR Scans Done", value: "11,420", unit: "Admit Verified", icon: QrCode, color: "text-[#0369A1]", bg: "bg-[#E0F2FE]" },
            { label: "Attendance %", value: "98.8%", unit: "Real-time Sync", icon: Activity, color: "text-[#2E7D5B]", bg: "bg-[#DFF8EB]" },
            { label: "Reports Generated", value: "45", unit: "Controller PDF", icon: FileText, color: "text-[#047857]", bg: "bg-[#D1FAE5]" },
            { label: "System Uptime", value: "99.98%", unit: "Zero Downtime", icon: Zap, color: "text-[#2E7D5B]", bg: "bg-[#DFF8EB]" },
          ].map((stat, idx) => {
            const IconComp = stat.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -3 }}
                className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-8 h-8 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-3`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                  <p className="text-xl font-black text-slate-900 tracking-tight">{stat.value}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800 mt-1 leading-snug">{stat.label}</p>
                  <p className="text-[10px] text-gray-400 font-medium mt-0.5">{stat.unit}</p>
                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Live Attendance Progress Bar */}
        <div className="mt-8 bg-[#143B2A] text-white p-6 rounded-3xl border border-[#2E7D5B] shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <span className="text-[10px] font-black uppercase text-amber-300 tracking-wider">
              Real-Time Examination Progress
            </span>
            <h3 className="text-lg font-black text-white">
              Morning & Evening Shift Candidate Check-in Status
            </h3>
            <p className="text-xs text-emerald-100 font-medium">
              11,420 out of 12,850 total enrolled students verified via QR Admit Cards across 38 exam halls.
            </p>
          </div>

          <div className="w-full lg:w-96 space-y-2">
            <div className="flex justify-between text-xs font-bold font-mono">
              <span className="text-emerald-100">Total Check-In Progress</span>
              <span className="text-[#34D399] font-black">98.8% Verified</span>
            </div>
            <div className="w-full bg-[#064E3B] h-3 rounded-full overflow-hidden p-0.5 border border-[#2E7D5B]">
              <div className="bg-gradient-to-r from-[#34D399] via-emerald-400 to-amber-300 h-full rounded-full w-[98.8%] transition-all duration-1000" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
