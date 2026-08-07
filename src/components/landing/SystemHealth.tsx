import React, { useState } from 'react';
import { 
  Server, Database, Cpu, HardDrive, Layers, Activity, 
  CheckCircle2, ShieldCheck, Lock, RefreshCw, AlertCircle, Eye, EyeOff
} from 'lucide-react';
import { motion } from 'motion/react';

export default function SystemHealth() {
  const [isAdminPreview, setIsAdminPreview] = useState<boolean>(false);

  return (
    <section id="system-health-section" className="py-16 bg-[#FFFDF8] border-b border-[#E6EFE9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#DFF8EB] text-[#2E7D5B] text-xs font-black px-3 py-1 rounded-full border border-[#B3E3CA] uppercase tracking-wider mb-2">
              <Server className="w-3.5 h-3.5 text-[#2E7D5B]" />
              <span>Infrastructure & Reliability</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F2937] tracking-tight">
              System Health & Service Monitor
            </h2>
            <p className="text-xs sm:text-sm text-[#4B5563] font-medium mt-1">
              Live uptime metrics for backend APIs, database connections, QR verification services, and PDF engines.
            </p>
          </div>

          {/* Admin Restricted Notice & Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAdminPreview(!isAdminPreview)}
              className="bg-[#1F2937] hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-xs"
            >
              {isAdminPreview ? <EyeOff className="w-4 h-4 text-[#FBBF24]" /> : <Eye className="w-4 h-4 text-[#4CAF88]" />}
              <span>{isAdminPreview ? 'Hide Detailed Admin Telemetry' : 'Preview Admin Health Telemetry'}</span>
            </button>
          </div>
        </div>

        {/* Security Notice Ribbon */}
        <div className="mb-6 p-3 bg-[#FEF3C7] border border-[#FDE68A] rounded-2xl flex items-center justify-between text-xs font-semibold text-[#B45309]">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#D97706] shrink-0" />
            <span>Institutional Security Note: Comprehensive raw logs restricted to authenticated Administrators after login.</span>
          </div>
          <span className="font-mono text-[10px] bg-[#FDE68A] px-2 py-0.5 rounded text-[#B45309] uppercase font-black">
            RBAC Level 1
          </span>
        </div>

        {/* Services Status Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3 mb-8">
          {[
            { name: "Database Status", status: "Operational", lat: "2.1ms", icon: Database },
            { name: "Backend API", status: "Healthy 99.99%", lat: "12ms", icon: Server },
            { name: "Email Service", status: "Active", lat: "Synced", icon: Activity },
            { name: "QR Service", status: "Online", lat: "1.4ms", icon: CheckCircle2 },
            { name: "Notification", status: "Operational", lat: "Active", icon: Activity },
            { name: "PDF Generator", status: "Ready", lat: "0.8s avg", icon: CheckCircle2 },
            { name: "Backup Status", status: "Daily Verified", lat: "12m ago", icon: Database },
            { name: "Server Host", status: "Cloud Container", lat: "Node.js v20", icon: Server },
          ].map((srv, idx) => {
            const IconComp = srv.icon;
            return (
              <div key={idx} className="bg-white p-3.5 rounded-2xl border border-[#E6EFE9] flex flex-col justify-between shadow-2xs">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <IconComp className="w-4 h-4 text-[#2E7D5B]" />
                    <span className="w-2 h-2 bg-[#4CAF88] rounded-full animate-ping" />
                  </div>
                  <p className="text-xs font-black text-[#1F2937]">{srv.name}</p>
                </div>
                <div className="mt-2">
                  <p className="text-[11px] font-bold text-[#2E7D5B]">{srv.status}</p>
                  <p className="text-[9px] font-mono text-gray-400">{srv.lat}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Admin Telemetry Cards (Visible when toggled or previewed) */}
        {isAdminPreview && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xl"
          >
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-400 flex items-center gap-1.5"><HardDrive className="w-4 h-4 text-teal-400" /> Storage Usage</span>
                <span className="text-teal-300 font-bold">34% (128 GB / 500 GB)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-teal-500 h-full w-[34%]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-400 flex items-center gap-1.5"><Layers className="w-4 h-4 text-amber-400" /> Memory Usage</span>
                <span className="text-amber-300 font-bold">48% (7.68 GB / 16 GB)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full w-[48%]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-400 flex items-center gap-1.5"><Cpu className="w-4 h-4 text-emerald-400" /> CPU Usage</span>
                <span className="text-emerald-300 font-bold">18% (8 vCPU Load)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[18%]" />
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
