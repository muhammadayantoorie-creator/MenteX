import React, { useState } from 'react';
import { 
  Printer, Download, FileText, CheckCircle2, Check, Filter, QrCode, X, Search, Layers 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BulkPrintCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PrintableBatch {
  id: string;
  type: 'Admit Cards' | 'Seat Plans' | 'Teacher Duty Slips' | 'Attendance Sheets' | 'Timetables' | 'QR Verification Badges';
  title: string;
  department: string;
  candidateCount: number;
  pagesCount: number;
  selected: boolean;
}

export default function BulkPrintCenterModal({ isOpen, onClose }: BulkPrintCenterModalProps) {
  const [isPrinting, setIsPrinting] = useState(false);
  const [printedSuccess, setPrintedSuccess] = useState(false);

  const [batches, setBatches] = useState<PrintableBatch[]>([
    {
      id: 'p-1',
      type: 'Admit Cards',
      title: 'Mid-Term Admit Cards — CS Semester 6',
      department: 'Computer Science',
      candidateCount: 140,
      pagesCount: 140,
      selected: true,
    },
    {
      id: 'p-2',
      type: 'Seat Plans',
      title: 'Hall 101 & Hall 102 Seating Grids',
      department: 'Electrical Engineering',
      candidateCount: 220,
      pagesCount: 12,
      selected: true,
    },
    {
      id: 'p-3',
      type: 'Teacher Duty Slips',
      title: 'Faculty Invigilation Badges & Slips',
      department: 'Management Sciences',
      candidateCount: 28,
      pagesCount: 14,
      selected: false,
    },
    {
      id: 'p-4',
      type: 'Attendance Sheets',
      title: 'Official Signature Verification Roster',
      department: 'Computer Science',
      candidateCount: 140,
      pagesCount: 10,
      selected: false,
    },
    {
      id: 'p-5',
      type: 'QR Verification Badges',
      title: 'Fast-Track Student QR Desk Passes',
      department: 'All Departments',
      candidateCount: 380,
      pagesCount: 38,
      selected: false,
    },
  ]);

  if (!isOpen) return null;

  const toggleSelect = (id: string) => {
    setBatches((prev) =>
      prev.map((b) => (b.id === id ? { ...b, selected: !b.selected } : b))
    );
  };

  const selectedBatches = batches.filter((b) => b.selected);
  const totalPages = selectedBatches.reduce((acc, b) => acc + b.pagesCount, 0);

  const handleExecutePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
      setPrintedSuccess(true);
      setTimeout(() => setPrintedSuccess(false), 2500);
      window.print();
    }, 1000);
  };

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
                <Printer className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-extrabold tracking-tight">Enterprise Bulk Print & Document Batching Center</h3>
                <p className="text-[11px] text-orange-100 font-medium">
                  Admit Cards, Seat Plans, Duty Slips, Attendance Sheets & QR Badges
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

          {/* Action Bar */}
          <div className="p-4 bg-slate-50 dark:bg-slate-850 border-b border-gray-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setBatches((prev) => prev.map((b) => ({ ...b, selected: true })))}
                className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-700 dark:text-gray-200 cursor-pointer"
              >
                Select All
              </button>
              <button
                onClick={() => setBatches((prev) => prev.map((b) => ({ ...b, selected: false })))}
                className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-700 dark:text-gray-200 cursor-pointer"
              >
                Clear Selection
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-700 dark:text-gray-300">
                {selectedBatches.length} Batches ({totalPages} pages)
              </span>

              <button
                disabled={selectedBatches.length === 0 || isPrinting}
                onClick={handleExecutePrint}
                className="px-5 py-2 bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-40"
              >
                <Printer className="w-4 h-4" />
                {isPrinting ? 'Preparing Spooler...' : 'Launch Bulk Print Jobs'}
              </button>
            </div>
          </div>

          {/* Content Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-3">
            {printedSuccess && (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 rounded-2xl text-emerald-800 dark:text-emerald-200 font-bold flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <span>Bulk printing spooled successfully to system print manager!</span>
              </div>
            )}

            <div className="space-y-2.5">
              {batches.map((b) => (
                <div
                  key={b.id}
                  onClick={() => toggleSelect(b.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    b.selected
                      ? 'bg-orange-50/50 dark:bg-slate-800/80 border-orange-500 shadow-xs'
                      : 'bg-white dark:bg-slate-850 border-gray-200 dark:border-slate-800 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={b.selected}
                      onChange={() => {}}
                      className="w-4 h-4 text-orange-600 rounded cursor-pointer"
                    />
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="px-2 py-0.5 bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 rounded font-bold text-[10px] uppercase">
                          {b.type}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">{b.department}</span>
                      </div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-xs">{b.title}</h4>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-black text-gray-900 dark:text-white text-xs block">
                      {b.candidateCount} Items
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">{b.pagesCount} PDF Pages</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
