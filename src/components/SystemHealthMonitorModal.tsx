import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SystemHealthDashboardView from './SystemHealthDashboardView';
import { Student, Teacher, Room, Exam, RecentActivity } from '../types';

interface SystemHealthMonitorModalProps {
  isOpen: boolean;
  onClose: () => void;
  students?: Student[];
  teachers?: Teacher[];
  rooms?: Room[];
  exams?: Exam[];
  activities?: RecentActivity[];
}

export default function SystemHealthMonitorModal({
  isOpen,
  onClose,
  students = [],
  teachers = [],
  rooms = [],
  exams = [],
  activities = []
}: SystemHealthMonitorModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="bg-white dark:bg-slate-950 rounded-3xl max-w-7xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] text-xs"
        >
          {/* Header Bar */}
          <div className="bg-slate-900 px-6 py-4 text-white flex justify-between items-center border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <h3 className="text-sm font-bold tracking-tight">System Health & Telemetry Command Center</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-slate-800 rounded-xl transition-colors text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 p-4 sm:p-6 overflow-y-auto custom-scrollbar">
            <SystemHealthDashboardView
              students={students}
              teachers={teachers}
              rooms={rooms}
              exams={exams}
              activities={activities}
              isModal={true}
              onCloseModal={onClose}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

