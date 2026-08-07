import React, { useState } from 'react';
import { FileText, Download, Printer, Filter, CheckCircle2, Search, X, Calendar, UserCheck, ShieldAlert, FileSpreadsheet } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SmartReportCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export type ReportCategory = 
  | 'Student Attendance' 
  | 'Teacher Invigilator Duties' 
  | 'Room Utilization' 
  | 'Seat Allocation Master' 
  | 'Exam Schedule Timetable' 
  | 'Schedule Conflicts' 
  | 'Incident Reports' 
  | 'QR Verification Audits';

export default function SmartReportCenterModal({ isOpen, onClose }: SmartReportCenterModalProps) {
  const [selectedReport, setSelectedReport] = useState<ReportCategory>('Student Attendance');
  const [dateRange, setDateRange] = useState('2026-07-20 to 2026-07-30');
  const [format, setFormat] = useState<'PDF' | 'EXCEL' | 'CSV'>('PDF');
  const [downloading, setDownloading] = useState(false);

  if (!isOpen) return null;

  const handleGenerateReport = () => {
    setDownloading(true);
    setTimeout(() => {
      const mockData = `Report: ${selectedReport}\nDate Range: ${dateRange}\nGenerated: ${new Date().toISOString()}\nStatus: Verified\n`;
      const blob = new Blob([mockData], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `MenteX_${selectedReport.replace(/\s+/g, '_')}_Report.${format.toLowerCase() === 'excel' ? 'xlsx' : format.toLowerCase()}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setDownloading(false);
    }, 1200);
  };

  const handlePrint = () => {
    window.print();
  };

  const reportList: { title: ReportCategory; desc: string; icon: any }[] = [
    { title: 'Student Attendance', desc: 'Comprehensive hall sign-in sheets & QR entry logs', icon: UserCheck },
    { title: 'Teacher Invigilator Duties', desc: 'Faculty room assignments, shift hours & workload distribution', icon: FileText },
    { title: 'Room Utilization', desc: 'Venue capacity efficiency, vacant slots & hall metrics', icon: Calendar },
    { title: 'Seat Allocation Master', desc: 'Blended seating arrangements & roll number layout sheets', icon: FileSpreadsheet },
    { title: 'Exam Schedule Timetable', desc: 'Master date/slot matrix filtered by department or degree', icon: Calendar },
    { title: 'Schedule Conflicts', desc: 'Audit report of double bookings & hall capacity violations', icon: ShieldAlert },
    { title: 'Incident Reports', desc: 'Unfair means (UMC) logs & hall supervisor notes', icon: ShieldAlert },
    { title: 'QR Verification Audits', desc: 'Digital admit card verification scan timestamps & geo logs', icon: CheckCircle2 },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold">Enterprise Smart Report Generator Center</h3>
                <p className="text-[11px] text-orange-100 font-medium">Export Compliance Reports in PDF, Excel & CSV Formats</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Grid */}
          <div className="flex-1 p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Report Selection list */}
            <div className="space-y-2">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2">1. Select Target Academic Report</h4>
              {reportList.map((item) => {
                const Icon = item.icon;
                const isSelected = selectedReport === item.title;
                return (
                  <button
                    key={item.title}
                    onClick={() => setSelectedReport(item.title)}
                    className={`w-full p-3 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-orange-50 dark:bg-orange-950/30 border-orange-500 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-gray-200 dark:border-slate-700 hover:border-gray-300'
                    }`}
                  >
                    <div className={`p-2 rounded-xl shrink-0 ${isSelected ? 'bg-orange-600 text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-gray-300'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className={`font-bold ${isSelected ? 'text-orange-700 dark:text-orange-300' : 'text-gray-900 dark:text-white'}`}>
                        {item.title}
                      </h5>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Configuration & Export controls */}
            <div className="bg-slate-50 dark:bg-slate-850 p-5 rounded-2xl border border-gray-200 dark:border-slate-800 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 dark:text-white">2. Report Export Configuration</h4>

                <div>
                  <label className="block text-gray-600 dark:text-gray-400 font-bold mb-1">Target Date Range</label>
                  <input
                    type="text"
                    value={dateRange}
                    onChange={(e) => setDateRange(e.target.value)}
                    className="w-full p-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-800 dark:text-gray-200"
                  />
                </div>

                <div>
                  <label className="block text-gray-600 dark:text-gray-400 font-bold mb-1">Export File Format</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['PDF', 'EXCEL', 'CSV'] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setFormat(fmt)}
                        className={`py-2 rounded-xl border font-bold text-center cursor-pointer transition-all ${
                          format === fmt
                            ? 'bg-orange-600 text-white border-orange-600 shadow-xs'
                            : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl text-[10px] text-amber-800 dark:text-amber-300">
                  Reports include official digital timestamps, university header watermarks, and verification QR hashes.
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-slate-700">
                <button
                  onClick={handlePrint}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Print
                </button>
                <button
                  onClick={handleGenerateReport}
                  disabled={downloading}
                  className="flex-[2] py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" /> {downloading ? 'Compiling PDF...' : `Download ${format} Report`}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
