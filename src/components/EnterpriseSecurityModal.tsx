import React, { useState } from 'react';
import { 
  ShieldCheck, ShieldAlert, Key, Lock, UserCheck, Activity, Terminal, AlertTriangle, CheckCircle2, X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface EnterpriseSecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EnterpriseSecurityModal({ isOpen, onClose }: EnterpriseSecurityModalProps) {
  const [ipWhitelist, setIpWhitelist] = useState('192.168.1.0/24, 10.0.0.0/16');

  const securityEvents = [
    { id: 'sec-1', time: '10:02:14', event: '2FA Auth Verified', user: 'admin@nutech.edu', ip: '192.168.1.45', status: 'SUCCESS' },
    { id: 'sec-2', time: '09:45:00', event: 'Invalid Password Attempt', user: 'unknown_student', ip: '182.160.10.12', status: 'BLOCKED' },
    { id: 'sec-3', time: '09:12:30', event: 'Role Permission Change', user: 'superadmin@nutech.edu', ip: '10.0.4.10', status: 'AUDITED' },
    { id: 'sec-4', time: '08:30:11', event: 'Session Token Refreshed', user: 'teacher_sarah', ip: '192.168.1.88', status: 'SUCCESS' },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[88vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-extrabold tracking-tight">Enterprise Security & Threat Monitoring Center</h3>
                <p className="text-[11px] text-orange-100 font-medium">
                  Active Sessions, Failed Login Audits, 2FA Enforcement & API Key Firewalls
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 bg-emerald-50/50 dark:bg-slate-800 rounded-2xl border border-emerald-200/50 dark:border-slate-700 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">System Threat Level</span>
                <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">LOW (Green)</p>
                <span className="text-[10px] text-emerald-600 font-bold">Firewall Active</span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Active User Sessions</span>
                <p className="text-xl font-black text-gray-900 dark:text-white">128</p>
                <span className="text-[10px] text-gray-500">Encrypted JWT v2</span>
              </div>

              <div className="p-4 bg-amber-50/50 dark:bg-slate-800 rounded-2xl border border-amber-200/50 dark:border-slate-700 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Failed Login Attempts</span>
                <p className="text-xl font-black text-amber-600 dark:text-amber-400">3</p>
                <span className="text-[10px] text-amber-600 font-bold">Auto IP Rate-Limited</span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">2FA Enforcement</span>
                <p className="text-xl font-black text-gray-900 dark:text-white">100% Admin</p>
                <span className="text-[10px] text-emerald-600 font-bold">Mandatory Admin 2FA</span>
              </div>
            </div>

            {/* Security Activity Feed */}
            <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-gray-200 dark:border-slate-700 space-y-3">
              <h4 className="font-extrabold text-gray-900 dark:text-white text-xs flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-orange-600" />
                  Real-time Security Firewall Event Stream
                </span>
                <span className="text-[10px] font-mono text-gray-400">TLS 1.3 Audit</span>
              </h4>

              <div className="space-y-2">
                {securityEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-gray-100 dark:border-slate-800 flex items-center justify-between text-[11px]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-gray-400 font-bold">{ev.time}</span>
                      <div>
                        <span className="font-bold text-gray-900 dark:text-white block">{ev.event}</span>
                        <span className="text-[10px] text-gray-400 font-mono">{ev.user} • IP: {ev.ip}</span>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-xl font-bold text-[10px] uppercase ${
                        ev.status === 'SUCCESS' || ev.status === 'AUDITED'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {ev.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
