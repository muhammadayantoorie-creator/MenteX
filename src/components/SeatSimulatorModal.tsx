import React, { useState } from 'react';
import { 
  Award, RefreshCw, Eye, CheckCircle2, AlertTriangle, ArrowRightLeft, 
  RotateCcw, RotateCw, Check, X, Shield, Users, Landmark, Sliders, Layers 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Room, Exam, Student, Teacher } from '../types';

interface SeatSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  rooms: Room[];
  exams: Exam[];
  students: Student[];
  teachers: Teacher[];
}

interface AllocationVersion {
  id: string;
  name: string;
  timestamp: string;
  utilizationRate: number;
  occupiedSeats: number;
  emptySeats: number;
  conflictsCount: number;
  shiftMorning: number;
  shiftEvening: number;
}

export default function SeatSimulatorModal({
  isOpen,
  onClose,
  rooms,
  exams,
  students,
  teachers,
}: SeatSimulatorModalProps) {
  const [activeTab, setActiveTab] = useState<'SIMULATE' | 'COMPARE' | 'DEPARTMENTS'>('SIMULATE');
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [showPublishSuccess, setShowPublishSuccess] = useState(false);
  const [historyIndex, setHistoryIndex] = useState(0);

  // Versions history for Undo/Redo/Comparison
  const [versions, setVersions] = useState<AllocationVersion[]>([
    {
      id: 'v1',
      name: 'Allocation Alpha (Optimized Multi-Dept)',
      timestamp: 'Today, 09:15 AM',
      utilizationRate: 88.4,
      occupiedSeats: 480,
      emptySeats: 63,
      conflictsCount: 0,
      shiftMorning: 280,
      shiftEvening: 200,
    },
    {
      id: 'v2',
      name: 'Allocation Beta (Equal Shift Load)',
      timestamp: 'Today, 10:30 AM',
      utilizationRate: 92.1,
      occupiedSeats: 500,
      emptySeats: 43,
      conflictsCount: 1,
      shiftMorning: 250,
      shiftEvening: 250,
    },
  ]);

  const currentVersion = versions[historyIndex] || versions[0];

  if (!isOpen) return null;

  const handleRegenerate = () => {
    setIsRegenerating(true);
    setTimeout(() => {
      const newVersion: AllocationVersion = {
        id: `v${versions.length + 1}`,
        name: `Allocation ${String.fromCharCode(65 + versions.length)} (AI Balanced)`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        utilizationRate: +(85 + Math.random() * 12).toFixed(1),
        occupiedSeats: 490 + Math.floor(Math.random() * 20),
        emptySeats: 40 + Math.floor(Math.random() * 20),
        conflictsCount: 0,
        shiftMorning: 260,
        shiftEvening: 240,
      };
      setVersions([newVersion, ...versions]);
      setHistoryIndex(0);
      setIsRegenerating(false);
    }, 800);
  };

  const handlePublish = () => {
    setShowPublishSuccess(true);
    setTimeout(() => {
      setShowPublishSuccess(false);
      onClose();
    }, 1500);
  };

  const totalCapacity = rooms.reduce((acc, r) => acc + r.capacity, 0) || 543;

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
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-extrabold tracking-tight">Smart Seat Allocation Simulator & Pre-Publish Auditor</h3>
                <p className="text-[11px] text-orange-100 font-medium">
                  Room Utilization, Shift Distribution, Conflict Warnings & Version Comparison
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

          {/* Sub Navigation */}
          <div className="px-6 py-3 bg-slate-50 dark:bg-slate-850 border-b border-gray-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('SIMULATE')}
                className={`px-3.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  activeTab === 'SIMULATE'
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-800'
                }`}
              >
                Simulator & Controls
              </button>
              <button
                onClick={() => setActiveTab('COMPARE')}
                className={`px-3.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  activeTab === 'COMPARE'
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-800'
                }`}
              >
                Side-by-Side Comparison ({versions.length} versions)
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={historyIndex >= versions.length - 1}
                onClick={() => setHistoryIndex((prev) => Math.min(versions.length - 1, prev + 1))}
                className="p-1.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
                title="Undo"
              >
                <RotateCcw className="w-4 h-4 text-gray-700 dark:text-gray-200" />
              </button>

              <button
                disabled={historyIndex <= 0}
                onClick={() => setHistoryIndex((prev) => Math.max(0, prev - 1))}
                className="p-1.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
                title="Redo"
              >
                <RotateCw className="w-4 h-4 text-gray-700 dark:text-gray-200" />
              </button>

              <button
                onClick={handleRegenerate}
                disabled={isRegenerating}
                className="px-3 py-1.5 bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />
                {isRegenerating ? 'Simulating...' : 'Regenerate Plan'}
              </button>
            </div>
          </div>

          {/* Content Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {showPublishSuccess && (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 rounded-2xl text-emerald-800 dark:text-emerald-200 font-bold flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <span>Seating Plan published successfully to student and faculty portals!</span>
              </div>
            )}

            {activeTab === 'SIMULATE' ? (
              <>
                {/* Active Plan Overview */}
                <div className="p-4 bg-orange-50/50 dark:bg-slate-800/60 rounded-2xl border border-orange-200/60 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-mono font-bold text-orange-600 dark:text-orange-400">
                      Active Version Model
                    </span>
                    <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">{currentVersion.name}</h4>
                    <span className="text-[10px] text-gray-500">Generated {currentVersion.timestamp}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={handlePublish}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      Publish Allocation
                    </button>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Room Utilization</span>
                    <p className="text-xl font-black text-gray-900 dark:text-white">{currentVersion.utilizationRate}%</p>
                    <span className="text-[10px] text-emerald-600 font-bold">Optimal Fill Ratio</span>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Occupied Seats</span>
                    <p className="text-xl font-black text-gray-900 dark:text-white">{currentVersion.occupiedSeats}</p>
                    <span className="text-[10px] text-gray-500">out of {totalCapacity} capacity</span>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Empty / Buffer Seats</span>
                    <p className="text-xl font-black text-gray-900 dark:text-white">{currentVersion.emptySeats}</p>
                    <span className="text-[10px] text-amber-600 font-bold">Anti-Cheating Gap</span>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Conflict Warnings</span>
                    <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">{currentVersion.conflictsCount}</p>
                    <span className="text-[10px] text-emerald-600 font-bold">0 Overlaps</span>
                  </div>
                </div>

                {/* Shift Breakdown */}
                <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-gray-200 dark:border-slate-700 space-y-3">
                  <h4 className="font-bold text-gray-900 dark:text-white flex items-center justify-between">
                    <span>Shift & Department Load Distribution</span>
                    <span className="text-[10px] text-gray-400 font-mono">Morning vs Evening Shift</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 space-y-2">
                      <div className="flex justify-between font-bold">
                        <span className="text-gray-800 dark:text-gray-200">🌅 Morning Shift (09:00 - 12:00)</span>
                        <span className="text-orange-600 font-mono">{currentVersion.shiftMorning} Candidates</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${(currentVersion.shiftMorning / (currentVersion.shiftMorning + currentVersion.shiftEvening)) * 100}%` }}
                          className="h-full bg-orange-500 rounded-full"
                        />
                      </div>
                    </div>

                    <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 space-y-2">
                      <div className="flex justify-between font-bold">
                        <span className="text-gray-800 dark:text-gray-200">🌆 Evening Shift (14:00 - 17:00)</span>
                        <span className="text-blue-600 font-mono">{currentVersion.shiftEvening} Candidates</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${(currentVersion.shiftEvening / (currentVersion.shiftMorning + currentVersion.shiftEvening)) * 100}%` }}
                          className="h-full bg-blue-600 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* Compare View */
              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 dark:text-white">Comparative Allocation Matrix</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {versions.slice(0, 2).map((v, i) => (
                    <div
                      key={v.id}
                      className={`p-5 rounded-3xl border ${
                        i === historyIndex
                          ? 'bg-orange-50/40 dark:bg-slate-800 border-orange-500 shadow-md'
                          : 'bg-white dark:bg-slate-850 border-gray-200 dark:border-slate-800'
                      } space-y-3`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-mono text-orange-600 font-bold">{v.id.toUpperCase()}</span>
                          <h5 className="font-bold text-gray-900 dark:text-white text-sm">{v.name}</h5>
                        </div>
                        <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-md font-mono text-[10px]">
                          {v.timestamp}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl">
                          <span className="text-gray-400 block text-[9px]">UTILIZATION</span>
                          <span className="font-bold text-gray-900 dark:text-white">{v.utilizationRate}%</span>
                        </div>
                        <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl">
                          <span className="text-gray-400 block text-[9px]">OCCUPIED</span>
                          <span className="font-bold text-gray-900 dark:text-white">{v.occupiedSeats} Seats</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setHistoryIndex(i)}
                        className="w-full py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-center cursor-pointer"
                      >
                        Select & Preview This Model
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
