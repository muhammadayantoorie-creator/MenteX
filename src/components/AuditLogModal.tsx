import React, { useState } from 'react';
import { Shield, Search, Download, Filter, X, Clock, User, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RecentActivity } from '../types';

interface AuditLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  activities: RecentActivity[];
}

export default function AuditLogModal({ isOpen, onClose, activities }: AuditLogModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  if (!isOpen) return null;

  const filteredLogs = activities.filter((act) => {
    const matchesSearch =
      act.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      act.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || act.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleExportCSV = () => {
    const headers = ['ID,Type,User,Message,Timestamp\n'];
    const rows = filteredLogs.map(
      (a) => `"${a.id}","${a.type}","${a.user}","${a.message.replace(/"/g, '""')}","${a.timestamp}"\n`
    );
    const blob = new Blob([headers.join(''), ...rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Audit_Logs_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-600/20 text-orange-400 border border-orange-500/30 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold">Enterprise Audit Trail Log</h3>
                <p className="text-[11px] text-gray-400">Security compliance, access logs & operational activity</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Controls Bar */}
          <div className="p-4 bg-gray-50 dark:bg-slate-850/80 border-b border-gray-200 dark:border-slate-800 flex flex-col sm:flex-row gap-3 items-center justify-between shrink-0">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search logs by keyword or user..."
                className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:border-orange-500 rounded-xl outline-hidden text-gray-900 dark:text-white"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-700 dark:text-gray-300 font-semibold cursor-pointer outline-hidden"
              >
                <option value="all">All Types</option>
                <option value="allocation">Seat Allocation</option>
                <option value="duty">Teacher Duty</option>
                <option value="exam">Exam Schedule</option>
                <option value="student">Student Mgmt</option>
                <option value="setting">System Settings</option>
              </select>

              <button
                onClick={handleExportCSV}
                className="px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all shadow-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            </div>
          </div>

          {/* Logs List */}
          <div className="flex-1 p-4 overflow-y-auto space-y-2.5">
            {filteredLogs.length === 0 ? (
              <div className="text-center py-12 text-gray-400">No audit log records match your filter criteria.</div>
            ) : (
              filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 bg-white dark:bg-slate-800/80 rounded-2xl border border-gray-200/70 dark:border-slate-700/80 flex items-start gap-3 hover:border-orange-300 dark:hover:border-slate-600 transition-all shadow-2xs"
                >
                  <div
                    className={`p-2 rounded-xl text-white font-bold text-[10px] uppercase shrink-0 ${
                      log.type === 'allocation'
                        ? 'bg-violet-600'
                        : log.type === 'duty'
                        ? 'bg-blue-600'
                        : log.type === 'exam'
                        ? 'bg-amber-600'
                        : log.type === 'student'
                        ? 'bg-emerald-600'
                        : 'bg-slate-700'
                    }`}
                  >
                    {log.type}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-white leading-snug">{log.message}</p>
                    <div className="flex items-center gap-4 mt-1.5 text-[10px] text-gray-500 dark:text-gray-400 font-mono">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 text-orange-500" />
                        {log.user}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-gray-400" />
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
