import React, { useState, useEffect } from 'react';
import { 
  Activity, ShieldAlert, CheckCircle2, QrCode, RefreshCw, Users, Landmark, 
  Clock, Radio, Bell, AlertTriangle, Eye, X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LiveCommandCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ScanFeedItem {
  id: string;
  time: string;
  studentName: string;
  rollNo: string;
  room: string;
  status: 'VERIFIED' | 'LATE' | 'FLAGGED';
}

export default function LiveCommandCenterModal({ isOpen, onClose }: LiveCommandCenterModalProps) {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [countdown, setCountdown] = useState(30);

  const [scanFeed, setScanFeed] = useState<ScanFeedItem[]>([
    { id: 'sc-1', time: '10:04:12', studentName: 'Alexander Wright', rollNo: 'CS-2024-001', room: 'Hall 101', status: 'VERIFIED' },
    { id: 'sc-2', time: '10:03:55', studentName: 'Evelyn Reed', rollNo: 'EE-2024-045', room: 'Hall 102', status: 'VERIFIED' },
    { id: 'sc-3', time: '10:03:22', studentName: 'Michael Chen', rollNo: 'ME-2024-089', room: 'Lab 204', status: 'FLAGGED' },
    { id: 'sc-4', time: '10:02:10', studentName: 'Sophia Patel', rollNo: 'CS-2024-012', room: 'Hall 101', status: 'LATE' },
  ]);

  // 30 second auto-refresh timer loop
  useEffect(() => {
    if (!isOpen || !autoRefresh) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Push new mock scan
          const newScan: ScanFeedItem = {
            id: `sc-${Date.now()}`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            studentName: `Candidate ${Math.floor(Math.random() * 900) + 100}`,
            rollNo: `NUTECH-2026-${Math.floor(Math.random() * 800) + 100}`,
            room: Math.random() > 0.5 ? 'Hall 101' : 'Hall 102',
            status: 'VERIFIED',
          };
          setScanFeed((feed) => [newScan, ...feed.slice(0, 9)]);
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, autoRefresh]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-5xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[88vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center relative">
                <Radio className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div>
                <h3 className="text-base font-extrabold tracking-tight flex items-center gap-2">
                  Live Examination Command & Monitoring Center
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                </h3>
                <p className="text-[11px] text-orange-100 font-medium">
                  Real-time Candidate Check-ins, Invigilator Attendance & Live QR Scans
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

          {/* Bar Control */}
          <div className="p-4 bg-slate-50 dark:bg-slate-850 border-b border-gray-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-700 dark:text-gray-300">
                ACTIVE SHIFT: Morning (09:00 AM - 12:00 PM)
              </span>
              <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-md font-bold text-[10px]">
                4 Active Halls
              </span>
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px]">
              <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700 dark:text-gray-300">
                <input
                  type="checkbox"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                  className="rounded text-orange-600 focus:ring-orange-500 w-4 h-4 cursor-pointer"
                />
                Auto Refresh ({countdown}s)
              </label>

              <button
                onClick={() => setCountdown(30)}
                className="p-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl cursor-pointer"
                title="Force Refresh Now"
              >
                <RefreshCw className="w-3.5 h-3.5 text-gray-700 dark:text-gray-200" />
              </button>
            </div>
          </div>

          {/* Content Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {/* Real-time KPI Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 bg-emerald-50/50 dark:bg-slate-800 rounded-2xl border border-emerald-200/50 dark:border-slate-700 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Students Checked In</span>
                <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">432 / 480</p>
                <span className="text-[10px] text-emerald-600 font-bold">90.0% Attendance Rate</span>
              </div>

              <div className="p-4 bg-amber-50/50 dark:bg-slate-800 rounded-2xl border border-amber-200/50 dark:border-slate-700 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Students Remaining</span>
                <p className="text-xl font-black text-amber-600 dark:text-amber-400">48</p>
                <span className="text-[10px] text-amber-600 font-bold">Entry Gate Desk Active</span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Teachers Present</span>
                <p className="text-xl font-black text-gray-900 dark:text-white">18 / 18</p>
                <span className="text-[10px] text-emerald-600 font-bold">100% Invigilator Coverage</span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Total QR Hall Entry Scans</span>
                <p className="text-xl font-black text-gray-900 dark:text-white">689</p>
                <span className="text-[10px] text-blue-600 font-bold">Real-time Stream Active</span>
              </div>
            </div>

            {/* Live QR Scan Feed Stream */}
            <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xs space-y-3">
              <h4 className="font-extrabold text-gray-900 dark:text-white text-xs flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-orange-600" />
                  Live Entry Gate QR Verification Stream
                </span>
                <span className="text-[10px] text-gray-400 font-mono">Stream Feed</span>
              </h4>

              <div className="space-y-2">
                {scanFeed.map((sc) => (
                  <div
                    key={sc.id}
                    className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-gray-100 dark:border-slate-800 flex items-center justify-between gap-3 text-[11px]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-gray-400 font-bold">{sc.time}</span>
                      <div>
                        <span className="font-bold text-gray-900 dark:text-white block">{sc.studentName}</span>
                        <span className="text-[10px] text-gray-400 font-mono">{sc.rollNo} • {sc.room}</span>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-xl font-bold text-[10px] uppercase ${
                        sc.status === 'VERIFIED'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : sc.status === 'LATE'
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                          : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {sc.status}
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
