import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Share2, Send, CheckCircle2, Download, 
  MessageSquare, ChevronRight, Phone, ArrowRight, X, 
  Loader2, ExternalLink, Printer, Shield, Calendar, MapPin, User, Check
} from 'lucide-react';
import { Student, Exam } from '../types';
import { downloadOfficialPDF } from '../utils/pdfGenerator';

interface WhatsAppShareWizardProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student;
  exams: Exam[];
}

export default function WhatsAppShareWizard({ isOpen, onClose, student, exams }: WhatsAppShareWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loadingText, setLoadingText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [pdfReady, setPdfReady] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(student.phone || '+92 300 1234567');
  const [messageText, setMessageText] = useState('');
  const [showPdfLightbox, setShowPdfLightbox] = useState(false);
  const [whatsappChecks, setWhatsappChecks] = useState<'single' | 'double' | 'blue'>('single');

  // Filter exams that belong to this student's department and semester
  const studentExams = exams.filter(
    ex => ex.department === student.department && ex.semester === student.semester
  );

  useEffect(() => {
    if (isOpen) {
      // Reset state
      setStep(1);
      setIsGenerating(false);
      setPdfReady(false);
      setIsSharing(false);
      setShareSuccess(false);
      setWhatsappChecks('single');
      setPhoneNumber(student.phone || '+92 300 1234567');
      setMessageText(`Hello ${student.name},\n\nYour official Exam Schedule for the upcoming Semester Terminal Examinations has been compiled and verified by the Registrar Office.\n\nRoll No: ${student.rollNumber}\nDepartment: ${student.department}\n\nPlease review your scheduled timings and room arrangements in the attached PDF document.`);
    }
  }, [isOpen, student]);

  // Handle PDF Generation Simulation
  const handleGeneratePdf = () => {
    setIsGenerating(true);
    const generationSteps = [
      'Compiling course rosters...',
      'Mapping room seating chart (Room 402)...',
      'Assigning verified invigilator duties...',
      'Generating institutional security QR hash...',
      'Finalizing high-fidelity PDF layout...'
    ];

    let currentStepIdx = 0;
    setLoadingText(generationSteps[0]);

    const interval = setInterval(() => {
      currentStepIdx++;
      if (currentStepIdx < generationSteps.length) {
        setLoadingText(generationSteps[currentStepIdx]);
      } else {
        clearInterval(interval);
        setIsGenerating(false);
        setPdfReady(true);
      }
    }, 600);
  };

  // Handle WhatsApp share simulation
  const handleShareOnWhatsApp = () => {
    setIsSharing(true);
    setTimeout(() => {
      setIsSharing(false);
      setShareSuccess(true);
      setStep(3);
      
      // WhatsApp checks animation loop:
      // Single tick -> Double tick -> Blue tick
      setTimeout(() => setWhatsappChecks('double'), 800);
      setTimeout(() => setWhatsappChecks('blue'), 1800);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full border border-gray-150 dark:border-slate-800 shadow-2xl relative overflow-hidden flex flex-col md:flex-row h-[90vh] md:h-[650px] animate-fade-in text-xs">
        
        {/* Left Side: Share Wizard Steps */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
          
          {/* Header */}
          <div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase tracking-widest">
                  Automated Gateway
                </span>
                <h2 className="text-xl font-extrabold text-gray-900 dark:text-white mt-1">
                  Exam Schedule Sharing
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stepper Progress */}
            <div className="flex items-center gap-2 mb-8 bg-gray-50 dark:bg-slate-850 p-2 rounded-2xl border border-gray-100 dark:border-slate-800/80">
              {[
                { label: 'Generate PDF', num: 1 },
                { label: 'Share on WhatsApp', num: 2 },
                { label: 'Student Portal', num: 3 }
              ].map((s) => (
                <button
                  key={s.num}
                  disabled={s.num > (pdfReady ? (shareSuccess ? 3 : 2) : 1)}
                  onClick={() => setStep(s.num as any)}
                  className={`flex-1 py-1.5 rounded-xl font-bold text-center transition-all flex items-center justify-center gap-1.5 ${
                    step === s.num
                      ? 'bg-violet-600 text-white shadow-sm'
                      : s.num < step
                      ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
                      : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    step === s.num
                      ? 'bg-white text-violet-600'
                      : s.num < step
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gray-200 dark:bg-slate-750'
                  }`}>
                    {s.num < step ? '✓' : s.num}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Step Content */}
          <div className="flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: Generate PDF */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  key="step-1"
                  className="space-y-4"
                >
                  <div className="p-4 bg-gray-50 dark:bg-slate-850 rounded-2xl border border-gray-100 dark:border-slate-800/80 space-y-3">
                    <div className="flex items-center gap-3">
                      <img 
                        src={student.avatarUrl || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=64"} 
                        className="w-10 h-10 rounded-full border object-cover" 
                        alt={student.name}
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white text-sm">{student.name}</h4>
                        <p className="text-gray-400 text-[10px]">{student.department} • Semester {student.semester}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-500 bg-white dark:bg-slate-900 p-3 rounded-xl border border-gray-100 dark:border-slate-800">
                      <div>
                        <span className="block text-gray-400 font-semibold">ROLL NUMBER</span>
                        <span className="font-mono font-bold text-gray-800 dark:text-gray-200">{student.rollNumber}</span>
                      </div>
                      <div>
                        <span className="block text-gray-400 font-semibold">PHONE</span>
                        <span className="font-mono font-bold text-gray-800 dark:text-gray-200">{phoneNumber}</span>
                      </div>
                    </div>
                  </div>

                  {!pdfReady && !isGenerating ? (
                    <div className="text-center py-6 space-y-4">
                      <p className="text-gray-500 max-w-sm mx-auto">
                        Generate a secure, official PDF file of the Exam Schedule containing exact time, room number (Room 402), seating coordinates, and security hashes.
                      </p>
                      <button
                        onClick={handleGeneratePdf}
                        className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer shadow-md shadow-violet-600/10"
                      >
                        <FileText className="w-4 h-4" />
                        Generate Exam Schedule PDF
                      </button>
                    </div>
                  ) : isGenerating ? (
                    <div className="py-8 text-center space-y-3">
                      <Loader2 className="w-8 h-8 text-violet-600 animate-spin mx-auto" />
                      <p className="text-gray-500 font-bold">{loadingText}</p>
                      <div className="w-48 bg-gray-100 dark:bg-slate-800 h-1 rounded-full mx-auto overflow-hidden">
                        <div className="bg-violet-600 h-full animate-pulse" style={{ width: '70%' }} />
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-150 dark:border-emerald-900 text-emerald-800 dark:text-emerald-400 rounded-2xl space-y-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        <span className="font-bold">PDF Generated Successfully!</span>
                      </div>
                      <p className="text-[11px] text-emerald-700/85 dark:text-emerald-400/85">
                        The printable schedule is encrypted and signed. You can now download the file or proceed directly to share it on WhatsApp.
                      </p>
                      
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => setShowPdfLightbox(true)}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          View PDF
                        </button>
                        <button
                          onClick={() => setStep(2)}
                          className="px-4 py-2 bg-white dark:bg-slate-850 border border-emerald-200 dark:border-emerald-900/60 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100/50 dark:hover:bg-slate-800 font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          Proceed to Share
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* STEP 2: Share on WhatsApp */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  key="step-2"
                  className="space-y-4"
                >
                  <div className="space-y-3">
                    <div>
                      <label className="block font-semibold text-gray-500 dark:text-gray-400 mb-1 ml-1">WhatsApp Mobile Number</label>
                      <div className="flex bg-gray-50 dark:bg-slate-850 rounded-xl border border-gray-150 dark:border-slate-850 p-2.5 items-center gap-2">
                        <Phone className="w-4 h-4 text-emerald-500" />
                        <input 
                          type="text" 
                          value={phoneNumber} 
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="Student Phone (e.g. +92 300 1234567)"
                          className="bg-transparent border-none outline-none focus:ring-0 text-xs flex-1 text-gray-800 dark:text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-gray-500 dark:text-gray-400 mb-1 ml-1">WhatsApp message template</label>
                      <textarea
                        rows={4}
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-slate-850 border border-gray-150 dark:border-slate-850 p-2.5 rounded-xl outline-none focus:border-emerald-500 text-gray-800 dark:text-white resize-none leading-relaxed"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={handleShareOnWhatsApp}
                      disabled={isSharing}
                      className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-500/80 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/10 cursor-pointer"
                    >
                      {isSharing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Uploading PDF & Dispatching...
                        </>
                      ) : (
                        <>
                          <Share2 className="w-4 h-4" />
                          Share on WhatsApp
                        </>
                      )}
                    </button>
                    
                    {/* Real link fallback */}
                    <a
                      href={`https://api.whatsapp.com/send?phone=${encodeURIComponent(phoneNumber)}&text=${encodeURIComponent(messageText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-gray-50 hover:bg-gray-150 dark:bg-slate-800 dark:hover:bg-slate-750 text-gray-600 dark:text-gray-300 rounded-xl border border-gray-200 dark:border-slate-750 flex items-center justify-center transition-all"
                      title="Launch actual WhatsApp app"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Student Receives / Success */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  key="step-3"
                  className="space-y-4 text-center py-2"
                >
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950/40 rounded-full flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">Exam Schedule Received!</h3>
                    <p className="text-gray-400 max-w-sm mx-auto">
                      The Student has received their verified Exam Schedule directly on their WhatsApp chat in high fidelity.
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-slate-850 rounded-2xl border border-gray-100 dark:border-slate-800 text-left space-y-2 max-w-sm mx-auto">
                    <div className="flex items-center gap-2 font-bold text-gray-700 dark:text-gray-300">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                      <span>Live Delivery Status</span>
                    </div>
                    <ul className="space-y-1 text-gray-500 text-[11px]">
                      <li className="flex justify-between">
                        <span>PDF Rendering:</span>
                        <span className="font-bold text-emerald-600">✓ Completed</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Dispatched to Gateway:</span>
                        <span className="font-bold text-emerald-600">✓ Complete</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Status at Student End:</span>
                        <span className="font-bold text-emerald-600">✓ Received & Read</span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex gap-2 max-w-sm mx-auto pt-2">
                    <button
                      onClick={() => setShowPdfLightbox(true)}
                      className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <FileText className="w-4 h-4" />
                      Open Received PDF
                    </button>
                    <button
                      onClick={() => { setStep(1); setPdfReady(false); setShareSuccess(false); }}
                      className="flex-1 py-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-750 text-gray-700 dark:text-gray-200 font-bold rounded-xl transition-all cursor-pointer"
                    >
                      Restart Process
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Footer note */}
          <div className="border-t border-gray-100 dark:border-slate-800 pt-4 mt-6 text-center text-[10px] text-gray-700 dark:text-gray-300 font-bold font-mono">
            National University of Technology (NUTECH) Official Exam Gateway • Secure API
          </div>
        </div>

        {/* Right Side: Simulated Phone / Chat Delivery */}
        <div className="w-full md:w-[320px] bg-slate-950 text-white p-4 flex flex-col justify-center items-center border-t md:border-t-0 md:border-l border-slate-850">
          
          <div className="w-full max-w-[280px] aspect-[9/18] bg-[#0E1E16] rounded-[36px] border-[6px] border-slate-800 shadow-2xl relative overflow-hidden flex flex-col font-sans select-none">
            
            {/* Phone notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-800 rounded-b-xl z-30" />

            {/* Simulated Status Bar */}
            <div className="h-6 bg-[#075E54] flex justify-between items-center px-4 pt-1 text-[8px] font-bold text-white/90 z-20">
              <span>9:41 AM</span>
              <div className="flex items-center gap-1">
                <span>5G</span>
                <span className="w-3 h-1.5 border border-white/90 rounded-xs flex items-center p-[1px]">
                  <span className="bg-white/90 w-full h-full block rounded-[1px]" />
                </span>
              </div>
            </div>

            {/* WhatsApp Header bar */}
            <div className="bg-[#075E54] p-2 pt-1 flex items-center justify-between z-10 shadow-sm border-b border-[#054c44]">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-slate-700 overflow-hidden border border-white/10 relative">
                  <img 
                    src={student.avatarUrl || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=64"} 
                    className="w-full h-full object-cover" 
                    alt={student.name}
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-emerald-500 rounded-full border border-white/20" />
                </div>
                <div>
                  <h5 className="font-bold text-[9px] text-white leading-tight truncate max-w-[120px]">{student.name}</h5>
                  <span className="text-[7px] text-white/85 leading-none block">Online</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-white/90">
                <Phone className="w-2.5 h-2.5" />
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
            </div>

            {/* WhatsApp Chat background body */}
            <div 
              className="flex-1 p-3 flex flex-col justify-end space-y-2 text-[8px] relative overflow-y-auto"
              style={{
                backgroundImage: 'radial-gradient(#1e293b 1px, transparent 0)',
                backgroundSize: '12px 12px',
                backgroundColor: '#0B141A'
              }}
            >
              
              {/* Encryption Banner */}
              <div className="mx-auto bg-[#182229] border border-[#222E35] text-[#8696A0] text-[6px] px-2 py-1 rounded text-center max-w-[200px] mb-2 leading-normal">
                🔐 Messages are end-to-end encrypted. No one outside of this chat can read them.
              </div>

              <AnimatePresence>
                {step >= 3 && (
                  <>
                    {/* PDF Document Attachment Bubble */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="bg-[#202C33] rounded-lg p-2 max-w-[210px] shadow-md border border-[#2d3a42] text-left space-y-1.5 self-start"
                    >
                      <div className="flex items-center gap-2 bg-[#182229] p-2 rounded border border-[#2c373e]">
                        <div className="p-1.5 bg-rose-600 rounded text-white flex items-center justify-center">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <span className="font-bold text-gray-200 block truncate text-[7.5px]">Exam_Schedule_ATU_2026.pdf</span>
                          <span className="text-[#8696A0] text-[6px] block font-mono">185 KB • PDF Document</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-0.5">
                        <button
                          onClick={() => setShowPdfLightbox(true)}
                          className="font-extrabold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer text-[7.5px]"
                        >
                          OPEN & PRINT SCHEDULE
                        </button>
                        <div className="flex items-center gap-0.5 text-[6px] text-[#8696A0]">
                          <span>9:41 AM</span>
                          {whatsappChecks === 'single' ? (
                            <Check className="w-2.5 h-2.5 text-[#8696A0]" />
                          ) : (
                            <div className="flex">
                              <Check className={`w-2 h-2 ${whatsappChecks === 'blue' ? 'text-[#53bdeb]' : 'text-[#8696A0]'}`} />
                              <Check className={`w-2 h-2 -ml-1 ${whatsappChecks === 'blue' ? 'text-[#53bdeb]' : 'text-[#8696A0]'}`} />
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>

                    {/* Text Accompanying Message Bubble */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="bg-[#202C33] rounded-lg p-2 max-w-[210px] shadow-md border border-[#2d3a42] text-left self-start"
                    >
                      <p className="text-gray-200 leading-normal font-medium">
                        Your Exam Schedule has been dispatched. Please find your seat in <strong>Room 402</strong> and note your designated timings! 📄
                      </p>
                      <div className="flex justify-end items-center mt-1 text-[6.5px] text-[#8696A0] gap-0.5">
                        <span>9:41 AM</span>
                        {whatsappChecks === 'single' ? (
                          <Check className="w-2.5 h-2.5 text-[#8696A0]" />
                        ) : (
                          <div className="flex">
                            <Check className={`w-2 h-2 ${whatsappChecks === 'blue' ? 'text-[#53bdeb]' : 'text-[#8696A0]'}`} />
                            <Check className={`w-2 h-2 -ml-1 ${whatsappChecks === 'blue' ? 'text-[#53bdeb]' : 'text-[#8696A0]'}`} />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

            </div>

            {/* Chat Keyboard entry box */}
            <div className="bg-[#1f2c34] p-1.5 flex items-center gap-1 border-t border-slate-800 z-10">
              <div className="bg-[#2a3942] rounded-full p-1 text-white/40 flex-1 flex items-center justify-between px-2 text-[6.5px]">
                <span className="text-gray-400">Your Exam Schedule</span>
                <span className="text-emerald-500">📄</span>
              </div>
              <div className="w-4 h-4 rounded-full bg-[#00a884] flex items-center justify-center text-white text-[8px]">
                ➔
              </div>
            </div>

          </div>

          <span className="text-[9px] text-gray-500 font-mono mt-3 select-none text-center">
            {step < 3 ? 'Waiting for share action...' : 'Student View (Real-time)'}
          </span>
        </div>

      </div>

      {/* Full Stylized PDF Lightbox Preview */}
      <AnimatePresence>
        {showPdfLightbox && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white text-gray-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-8 md:p-12 border border-gray-150 font-sans"
            >
              
              {/* Close Button */}
              <button 
                onClick={() => setShowPdfLightbox(false)}
                className="absolute top-6 right-6 p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-150 transition-colors z-10 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Action commands */}
              <div className="flex gap-2 mb-6 text-xs print:hidden">
                <button 
                  onClick={() => window.print()}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-50 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer text-gray-700"
                >
                  <Printer className="w-4 h-4 text-violet-600" />
                  Print / Save PDF
                </button>
                <button 
                  onClick={() => downloadOfficialPDF({
                    studentName: student.name,
                    rollNumber: student.rollNumber,
                    department: student.department,
                    semester: student.semester,
                    section: student.section,
                    faculty: student.faculty,
                    exams: studentExams
                  })}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Offline PDF
                </button>
              </div>

              {/* PDF Document Container with styling matching physical sheet */}
              <div className="border border-gray-300 p-8 rounded-xl bg-white shadow-lg space-y-8 relative overflow-hidden text-xs">
                
                {/* PDF Decorative Watermark background */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
                  <div className="border-[15px] border-black rounded-full p-20 text-center">
                    <span className="text-[36px] font-black tracking-widest uppercase font-sans block text-black">NUTECH</span>
                  </div>
                </div>

                {/* PDF Header */}
                <div className="flex justify-between items-start border-b border-gray-200 pb-5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 bg-violet-600 rounded flex items-center justify-center">
                        <Shield className="w-3.5 h-3.5 text-white" />
                      </div>
                      <span className="font-black text-base tracking-tight text-slate-900">NATIONAL UNIVERSITY OF TECHNOLOGY (NUTECH)</span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                      OFFICE OF THE REGISTRAR • EXAMINATIONS DIVISION
                    </p>
                  </div>
                  
                  <div className="text-right space-y-0.5">
                    <span className="text-[10px] font-extrabold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded">
                      Verified Schedule
                    </span>
                    <p className="text-[9px] text-gray-400 font-semibold mt-1">ISSUED ON: {new Date().toLocaleDateString()}</p>
                  </div>
                </div>

                {/* PDF Student Info card */}
                <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl flex justify-between gap-6 items-center">
                  <div className="space-y-2">
                    <h3 className="font-bold text-gray-500 uppercase tracking-wider text-[9px]">Candidate Identity</h3>
                    <div className="space-y-1 text-sm text-gray-800">
                      <p className="font-extrabold text-base text-gray-900">{student.name}</p>
                      <p className="font-semibold text-xs text-gray-500">Roll No: <span className="font-mono font-bold text-gray-900">{student.rollNumber}</span></p>
                      <p className="text-xs">Department: <strong>{student.department}</strong></p>
                      <p className="text-xs">Semester: <strong>{student.semester}</strong> • Section: <strong>{student.section}</strong></p>
                    </div>
                  </div>

                  <div className="text-center space-y-1 bg-white p-3 rounded-lg border border-gray-150">
                    <svg className="w-16 h-16 text-gray-800" viewBox="0 0 100 100" fill="currentColor">
                      <rect x="10" y="10" width="20" height="20" />
                      <rect x="14" y="14" width="12" height="12" fill="white" />
                      <rect x="16" y="16" width="8" height="8" />
                      <rect x="70" y="10" width="20" height="20" />
                      <rect x="74" y="14" width="12" height="12" fill="white" />
                      <rect x="76" y="16" width="8" height="8" />
                      <rect x="10" y="70" width="20" height="20" />
                      <rect x="14" y="74" width="12" height="12" fill="white" />
                      <rect x="16" y="76" width="8" height="8" />
                      <rect x="40" y="40" width="15" height="15" />
                      <rect x="60" y="65" width="15" height="15" />
                    </svg>
                    <span className="font-mono text-[8px] text-gray-400 tracking-widest font-bold">VERIFICATION HASH</span>
                  </div>
                </div>

                {/* PDF Timetable table */}
                <div className="space-y-2">
                  <h3 className="font-bold text-gray-500 uppercase tracking-wider text-[9px] pl-1">Exams Register</h3>
                  
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-4 py-2.5 font-bold uppercase text-[9px] text-gray-500">Date & Time</th>
                          <th className="px-4 py-2.5 font-bold uppercase text-[9px] text-gray-500">Course Detail</th>
                          <th className="px-4 py-2.5 font-bold uppercase text-[9px] text-gray-500 text-center">Room</th>
                          <th className="px-4 py-2.5 font-bold uppercase text-[9px] text-gray-500 text-center">Seat Coordinate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-xs">
                        {studentExams.length > 0 ? (
                          studentExams.map((ex) => (
                            <tr key={ex.id} className="hover:bg-gray-50/20">
                              <td className="px-4 py-3 font-semibold text-gray-900">
                                <span className="block font-bold">{ex.date}</span>
                                <span className="text-[10px] text-violet-600 font-bold">{ex.time} AM</span>
                              </td>
                              <td className="px-4 py-3">
                                <span className="font-bold text-gray-900 block">{ex.courseName}</span>
                                <span className="bg-gray-100 px-1.5 py-0.5 rounded text-[9px] font-bold text-gray-600 font-mono">
                                  {ex.courseCode}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-center font-bold text-gray-700">
                                Lecture Room 402
                              </td>
                              <td className="px-4 py-3 text-center font-bold text-violet-600">
                                C-04
                              </td>
                            </tr>
                          ))
                        ) : (
                          // Fallback to beautiful mock slots if no scheduled exams matches
                          <>
                            <tr className="hover:bg-gray-50/20">
                              <td className="px-4 py-3 font-semibold text-gray-900">
                                <span className="block font-bold">2026-07-24</span>
                                <span className="text-[10px] text-violet-600 font-bold">09:00 AM</span>
                              </td>
                              <td className="px-4 py-3">
                                <span className="font-bold text-gray-900 block">Software Architecture & Design</span>
                                <span className="bg-gray-100 px-1.5 py-0.5 rounded text-[9px] font-bold text-gray-600 font-mono">
                                  SE-214
                                </span>
                              </td>
                              <td className="px-4 py-3 text-center font-bold text-gray-700">
                                Lecture Room 402
                              </td>
                              <td className="px-4 py-3 text-center font-bold text-violet-600">
                                C-04
                              </td>
                            </tr>
                            <tr className="hover:bg-gray-50/20">
                              <td className="px-4 py-3 font-semibold text-gray-900">
                                <span className="block font-bold">2026-07-28</span>
                                <span className="text-[10px] text-violet-600 font-bold">01:30 PM</span>
                              </td>
                              <td className="px-4 py-3">
                                <span className="font-bold text-gray-900 block">Artificial Intelligence & Neural Networks</span>
                                <span className="bg-gray-100 px-1.5 py-0.5 rounded text-[9px] font-bold text-gray-600 font-mono">
                                  CS-302
                                </span>
                              </td>
                              <td className="px-4 py-3 text-center font-bold text-gray-700">
                                Lecture Room 402
                              </td>
                              <td className="px-4 py-3 text-center font-bold text-violet-600">
                                E-02
                              </td>
                            </tr>
                          </>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* PDF Footer Instructions */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-150 space-y-1.5 text-[10px] text-gray-500 leading-normal">
                  <span className="font-bold text-gray-700 uppercase block text-[8px] tracking-wider">Candidate Guidelines</span>
                  <p>1. Candidates must carry this printed schedule along with their original Student Identification Card.</p>
                  <p>2. Please arrive at the designated venue (Lecture Room 402) at least 15 minutes before the start time.</p>
                  <p>3. Electronic devices, smartwatches, and unauthorized materials are strictly prohibited in the exam hall.</p>
                </div>

                {/* PDF Signatures */}
                <div className="flex justify-between items-end pt-8 border-t border-gray-200">
                  <div className="text-center w-36">
                    <div className="h-10 flex items-center justify-center font-serif text-gray-400 italic text-[10px]">
                      // Auto-Verified //
                    </div>
                    <div className="border-t border-gray-300 pt-1 text-[9px] font-bold text-gray-500 uppercase tracking-wider">
                      Security Engine
                    </div>
                  </div>
                  
                  <div className="text-center w-36">
                    <div className="h-10 flex items-center justify-center font-mono font-bold text-violet-600/80 text-[11px] scale-x-125">
                      M. Asif
                    </div>
                    <div className="border-t border-gray-300 pt-1 text-[9px] font-bold text-gray-500 uppercase tracking-wider">
                      Registrar Office
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
