import React from 'react';
import { BarChart2, TrendingUp, Users, QrCode, Download, Eye, Clock, Activity, X, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdvancedAnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdvancedAnalyticsModal({ isOpen, onClose }: AdvancedAnalyticsModalProps) {
  if (!isOpen) return null;

  const activityTrends = [
    { hour: '08:00', students: 120, qrScans: 450 },
    { hour: '10:00', students: 480, qrScans: 1280 },
    { hour: '12:00', students: 890, qrScans: 2310 },
    { hour: '14:00', students: 650, qrScans: 1840 },
    { hour: '16:00', students: 420, qrScans: 920 },
    { hour: '18:00', students: 190, qrScans: 310 },
  ];

  const portalUsageData = [
    { name: 'Admit Card Downloads', count: 4250, color: 'bg-orange-500' },
    { name: 'Seating Lookup', count: 8920, color: 'bg-blue-500' },
    { name: 'Duty Schedule Check', count: 1840, color: 'bg-emerald-500' },
    { name: 'QR Hall Entry Verification', count: 6890, color: 'bg-amber-500' },
    { name: 'Result/Grade Inquiries', count: 3100, color: 'bg-violet-500' },
  ];

  const maxCount = Math.max(...portalUsageData.map((d) => d.count));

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
                <BarChart2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold">Enterprise Usage & System Telemetry Analytics</h3>
                <p className="text-[11px] text-orange-100 font-medium">DAU/WAU/MAU Metrics, QR Verification Scans & Portal Traffic</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {/* Top Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Daily Active Users (DAU)</span>
                <p className="text-xl font-black text-gray-900 dark:text-white">2,840</p>
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> +14.2% today
                </span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Weekly Active (WAU)</span>
                <p className="text-xl font-black text-gray-900 dark:text-white">8,910</p>
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> +8.5% this week
                </span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Total QR Hall Scans</span>
                <p className="text-xl font-black text-gray-900 dark:text-white">6,890</p>
                <span className="text-[10px] text-orange-600 font-bold flex items-center gap-0.5">
                  <QrCode className="w-3 h-3" /> 99.8% verification rate
                </span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase">Admit Card Exports</span>
                <p className="text-xl font-black text-gray-900 dark:text-white">4,250</p>
                <span className="text-[10px] text-blue-600 font-bold flex items-center gap-0.5">
                  <Download className="w-3 h-3" /> PDF / Mobile passes
                </span>
              </div>
            </div>

            {/* Custom SVG Traffic Visualization */}
            <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xs space-y-3">
              <h4 className="font-bold text-gray-900 dark:text-white flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-orange-500" />
                  Hourly Active Session Traffic & Hall Entry Scans
                </span>
                <div className="flex items-center gap-3 text-[10px] font-mono">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> QR Entry Scans</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Active Candidates</span>
                </div>
              </h4>

              <div className="grid grid-cols-6 gap-2 pt-4 pb-2 items-end h-36 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-gray-100 dark:border-slate-800">
                {activityTrends.map((trend, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1 h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-1 h-full">
                      <div
                        style={{ height: `${(trend.qrScans / 2500) * 100}%` }}
                        className="w-4 bg-orange-500 rounded-t-md transition-all duration-300"
                        title={`QR Scans: ${trend.qrScans}`}
                      />
                      <div
                        style={{ height: `${(trend.students / 1000) * 100}%` }}
                        className="w-4 bg-blue-600 rounded-t-md transition-all duration-300"
                        title={`Students Active: ${trend.students}`}
                      />
                    </div>
                    <span className="font-mono text-[9px] text-gray-500 dark:text-gray-400 font-bold">{trend.hour}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Horizontal Bar Chart for Portal Usage */}
            <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xs space-y-3">
              <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-emerald-500" />
                Portal Module Interaction Frequency
              </h4>

              <div className="space-y-2.5">
                {portalUsageData.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between font-bold text-[11px]">
                      <span className="text-gray-800 dark:text-gray-200">{item.name}</span>
                      <span className="font-mono text-gray-500">{item.count.toLocaleString()} actions</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${(item.count / maxCount) * 100}%` }}
                        className={`h-full ${item.color} rounded-full transition-all duration-500`}
                      />
                    </div>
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
