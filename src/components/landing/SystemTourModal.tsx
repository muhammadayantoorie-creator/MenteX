import React, { useState } from 'react';
import { 
  Sparkles, ChevronRight, ChevronLeft, CheckCircle2, 
  X, Grid, Users, QrCode, FileText, ShieldCheck, School
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SystemTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (role: 'Admin' | 'Student' | 'Teacher') => void;
}

const TOUR_STEPS = [
  {
    step: 1,
    title: "Welcome to MenteX Enterprise",
    icon: School,
    badge: "System Tour 1/7",
    description: "Welcome to the National University Examination Management System. MenteX automates candidate seating matrix creation, faculty duty scheduling, and QR code admit card verification.",
    highlight: "Designed for Controller of Examinations, Faculty Proctors, and Candidate Students."
  },
  {
    step: 2,
    title: "Executive Dashboard Overview",
    icon: ShieldCheck,
    badge: "System Tour 2/7",
    description: "Live real-time operational overview tracking candidate check-ins, active exam halls, invigilator presence, and attendance percentages across Morning and Evening shifts.",
    highlight: "Real-time sync with database backup every 15 minutes."
  },
  {
    step: 3,
    title: "Collision-Free Seat Allocation",
    icon: Grid,
    badge: "System Tour 3/7",
    description: "Double-blind mathematical matrix algorithm that automatically places students from different courses in adjacent seats, eliminating neighbor cheating risk.",
    highlight: "Supports printable hall seating plans and row-by-row seat charts."
  },
  {
    step: 4,
    title: "Teacher & Invigilator Portal",
    icon: Users,
    badge: "System Tour 4/7",
    description: "Faculty members view assigned invigilation shifts, manage duty swap requests, and access the mobile QR Admit Scanner for candidate verification.",
    highlight: "Fair load distribution preventing faculty from invigilating their own course exams."
  },
  {
    step: 5,
    title: "Student Candidate Portal",
    icon: QrCode,
    badge: "System Tour 5/7",
    description: "Students check terminal examination date sheets, view assigned hall and seat row numbers, and download official signed PDF QR Admit Cards.",
    highlight: "Instant digital access from mobile or desktop."
  },
  {
    step: 6,
    title: "Instant QR Admit Verification",
    icon: QrCode,
    badge: "System Tour 6/7",
    description: "Rapid student check-in at campus entry gates and exam hall doors. Mobile QR scanner decrypts student credentials instantly to stop impersonation.",
    highlight: "Automates real-time digital attendance marking."
  },
  {
    step: 7,
    title: "Institutional Reports & Analytics",
    icon: FileText,
    badge: "System Tour 7/7",
    description: "Export comprehensive examination summaries, faculty invigilation compliance logs, and student attendance slips in PDF or Excel formats.",
    highlight: "ISO/IEC 27001 compliant institutional reporting."
  }
];

export default function SystemTourModal({ isOpen, onClose, onSelectRole }: SystemTourModalProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  if (!isOpen) return null;

  const currentStep = TOUR_STEPS[currentStepIndex];
  const isLast = currentStepIndex === TOUR_STEPS.length - 1;
  const isFirst = currentStepIndex === 0;

  const handleNext = () => {
    if (isLast) {
      onClose();
    } else {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirst) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const StepIcon = currentStep.icon;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-gray-200 overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <span className="text-[10px] font-black uppercase text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              {currentStep.badge}
            </span>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-slate-900 text-xs font-bold cursor-pointer"
            >
              Skip Tour
            </button>
          </div>

          {/* Tour Body */}
          <div className="py-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-700 text-white flex items-center justify-center shadow-lg shadow-teal-700/20">
              <StepIcon className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              {currentStep.title}
            </h3>

            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
              {currentStep.description}
            </p>

            <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl text-xs text-amber-900 font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{currentStep.highlight}</span>
            </div>
          </div>

          {/* Progress Indicators & Navigation */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            
            {/* Progress Dots */}
            <div className="flex items-center gap-1.5">
              {TOUR_STEPS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === currentStepIndex ? 'w-6 bg-teal-700' : 'w-2 bg-gray-200'
                  }`}
                  title={`Go to step ${idx + 1}`}
                />
              ))}
            </div>

            {/* Next / Prev Buttons */}
            <div className="flex items-center gap-2">
              {!isFirst && (
                <button
                  onClick={handlePrev}
                  className="px-3.5 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
                >
                  Back
                </button>
              )}

              <button
                onClick={handleNext}
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-black rounded-xl transition-all shadow-md flex items-center gap-1 cursor-pointer"
              >
                <span>{isLast ? 'Finish Tour' : 'Next Step'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
