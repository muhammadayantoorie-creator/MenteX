import React, { useState } from 'react';
import { 
  Calendar, Grid, Clock, QrCode, CheckCircle2, FileText, 
  ArrowRight, Sparkles, ChevronRight, Play, ShieldCheck, Cpu, Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Step {
  id: number;
  stepNumber: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: any;
  accentColor: string;
  badgeText: string;
  deliverables: string[];
}

export const WORKFLOW_STEPS: Step[] = [
  {
    id: 1,
    stepNumber: '01',
    title: 'Schedule Examinations',
    shortDesc: 'Configure course codes, duration, shifts, and conflict-free exam dates.',
    fullDesc: 'Upload exam courses or connect ERP data. Set morning and evening shifts with automatic constraint checking for student subject overlaps.',
    icon: Calendar,
    accentColor: 'from-[#EA580C] to-[#F59E0B]',
    badgeText: 'Phase 1 • Planning',
    deliverables: ['Master Exam Calendar', 'Course Batch Matrix', 'Time-Shift Mapping']
  },
  {
    id: 2,
    stepNumber: '02',
    title: 'Allocate Seating Matrix',
    shortDesc: 'Generate collision-free seating plans with anti-cheating distance rules.',
    fullDesc: 'Algorithmically distribute students across available halls in the Academic Block (Floors 2nd–6th). Alternating registration numbers prevent neighboring cheating.',
    icon: Grid,
    accentColor: 'from-[#059669] to-[#34D399]',
    badgeText: 'Phase 2 • Automated Engine',
    deliverables: ['Hall Door Seating Charts', 'Desk Tag Labels', 'Anti-Collocation Index']
  },
  {
    id: 3,
    stepNumber: '03',
    title: 'Generate Timetables',
    shortDesc: 'Publish personalized student admit cards and faculty invigilation duties.',
    fullDesc: 'Instantly compile candidate admit slips featuring unique QR verification codes, assigned hall numbers, desk coordinates, and invigilator duty rosters.',
    icon: Clock,
    accentColor: 'from-[#2563EB] to-[#60A5FA]',
    badgeText: 'Phase 3 • Distribution',
    deliverables: ['QR Admit Slips (PDF)', 'Faculty Invigilation Duty List', 'WhatsApp/Email Broadcast']
  },
  {
    id: 4,
    stepNumber: '04',
    title: 'Conduct Examinations',
    shortDesc: 'Live hall monitoring, biometric/QR check-ins, and supply tracking.',
    fullDesc: 'Faculty invigilators scan candidate QR admit slips using mobile/tablet devices. System records entry timestamps and flags unauthorized candidates instantly.',
    icon: QrCode,
    accentColor: 'from-[#7C3AED] to-[#A78BFA]',
    badgeText: 'Phase 4 • Live Execution',
    deliverables: ['Real-Time Candidate Scans', 'Answer Booklet Tracking', 'Incidence Log System']
  },
  {
    id: 5,
    stepNumber: '05',
    title: 'Verify Attendance',
    shortDesc: 'Digital signature logs and live attendance tally per examination hall.',
    fullDesc: 'Invigilators verify attendance counts against seating matrices in real-time. Automated alert notifications identify missing candidates within 15 minutes.',
    icon: CheckCircle2,
    accentColor: 'from-[#059669] to-[#10B981]',
    badgeText: 'Phase 5 • Verification',
    deliverables: ['Digital Attendance Register', 'Absentee Audit List', 'Hall Sheet Sign-Off']
  },
  {
    id: 6,
    stepNumber: '06',
    title: 'Generate Reports & Analytics',
    shortDesc: 'Instant post-exam audits, hall performance metrics, and archive export.',
    fullDesc: 'Compile comprehensive examination session reports, duty logs, and seat utilization metrics for Controller of Examinations sign-off with 1-click PDF/Excel export.',
    icon: FileText,
    accentColor: 'from-[#D97706] to-[#FBBF24]',
    badgeText: 'Phase 6 • Finalization',
    deliverables: ['Controller Audit Report', 'Faculty Duty Logs', 'Cryptographic Archives']
  }
];

export default function HowExamFlowWorks() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const currentStep = WORKFLOW_STEPS.find(s => s.id === activeStep) || WORKFLOW_STEPS[0];

  return (
    <section id="how-it-works" className="py-16 sm:py-20 bg-[#FAF9F5] border-b border-[#E6EFE9] relative overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#DFF8EB]/40 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFF4E5]/50 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-[#DFF8EB] text-[#2E7D5B] text-xs font-bold px-3.5 py-1.5 rounded-full border border-[#B3E3CA] shadow-xs mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>End-to-End Exam Operations Lifecycle</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#111827] tracking-tight">
            How MenteX Powers University Examinations
          </h2>
          <p className="text-sm text-[#4B5563] font-medium mt-2 leading-relaxed">
            From initial date-sheet planning to final Controller reports — six automated, error-free steps designed for maximum security and peace of mind.
          </p>
        </div>

        {/* Workflow Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Step Cards List */}
          <div className="lg:col-span-5 space-y-3">
            {WORKFLOW_STEPS.map((step) => {
              const isActive = step.id === activeStep;
              const IconComponent = step.icon;
              return (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                    isActive
                      ? 'bg-white border-[#2E7D5B] shadow-md ring-2 ring-[#34D399]/30'
                      : 'bg-[#F3F4F1]/70 hover:bg-white border-[#E5E7EB] hover:border-[#34D399]/50'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs shrink-0 shadow-xs ${
                    isActive 
                      ? 'bg-[#064E3B] text-[#A7F3D0]' 
                      : 'bg-white text-[#374151] border border-gray-200'
                  }`}>
                    {step.stepNumber}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-black uppercase tracking-wider ${
                        isActive ? 'text-[#059669]' : 'text-gray-500'
                      }`}>
                        {step.badgeText}
                      </span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#34D399] animate-ping" />
                      )}
                    </div>
                    <h3 className={`text-sm font-extrabold mt-0.5 ${
                      isActive ? 'text-[#111827]' : 'text-[#374151]'
                    }`}>
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#6B7280] font-medium leading-snug line-clamp-2 mt-0.5">
                      {step.shortDesc}
                    </p>
                  </div>

                  <ChevronRight className={`w-4 h-4 self-center transition-transform ${
                    isActive ? 'text-[#059669] translate-x-1' : 'text-gray-400'
                  }`} />
                </div>
              );
            })}
          </div>

          {/* Right Column: Step Active Detail Visual Showcase */}
          <div className="lg:col-span-7 sticky top-24">
            <div className="bg-white rounded-3xl border border-[#E6EFE9] p-6 sm:p-8 shadow-xl relative overflow-hidden">
              
              {/* Header Badge */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${currentStep.accentColor} text-white flex items-center justify-center shadow-md`}>
                    <currentStep.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-[#059669]">
                      Step {currentStep.stepNumber} of 06
                    </span>
                    <h3 className="text-xl font-black text-[#111827]">
                      {currentStep.title}
                    </h3>
                  </div>
                </div>

                <span className="bg-[#FFF4E5] text-[#B45309] border border-[#FDBA74] text-xs font-extrabold px-3 py-1 rounded-full">
                  {currentStep.badgeText}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-[#374151] font-medium leading-relaxed mb-6 bg-[#FAF9F5] p-4 rounded-2xl border border-[#E5E7EB]">
                {currentStep.fullDesc}
              </p>

              {/* Automated Deliverables Checklist */}
              <div className="space-y-3 mb-6">
                <h4 className="text-xs font-black uppercase text-[#111827] tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#059669]" /> Automated System Deliverables:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {currentStep.deliverables.map((item, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-2 p-2.5 bg-[#ECFDF5] rounded-xl border border-[#A7F3D0] text-xs font-extrabold text-[#065F46]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process Visual Diagram */}
              <div className="bg-[#143B2A] text-white p-5 rounded-2xl border border-[#2E7D5B] space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#A7F3D0] font-bold flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" /> MenteX Core Algorithm
                  </span>
                  <span className="text-amber-300 font-bold">Status: Ready</span>
                </div>
                <div className="p-3 bg-[#064E3B] rounded-xl border border-[#34D399]/30 text-xs font-mono text-emerald-100 leading-relaxed flex items-center justify-between">
                  <span>Executing Module: {currentStep.title}</span>
                  <span className="bg-[#34D399] text-[#064E3B] px-2 py-0.5 rounded font-black text-[10px]">VERIFIED</span>
                </div>
              </div>

              {/* Step Navigation Controls */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-6">
                <button
                  disabled={activeStep === 1}
                  onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
                  className="px-4 py-2 rounded-xl text-xs font-bold border border-gray-200 text-[#374151] hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  ← Previous Phase
                </button>

                <div className="flex items-center gap-1">
                  {WORKFLOW_STEPS.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveStep(s.id)}
                      className={`h-2 rounded-full transition-all ${
                        s.id === activeStep ? 'w-6 bg-[#059669]' : 'w-2 bg-gray-200 hover:bg-gray-300'
                      }`}
                    />
                  ))}
                </div>

                <button
                  disabled={activeStep === WORKFLOW_STEPS.length}
                  onClick={() => setActiveStep(prev => Math.min(WORKFLOW_STEPS.length, prev + 1))}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#059669] hover:bg-[#047857] text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1"
                >
                  Next Phase <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
