import React, { useState, useEffect } from 'react';
import { 
  Send, Mail, MessageSquare, Users, BookOpen, 
  CheckCircle2, BellRing, Sparkles, X, RefreshCw, Share2, Bell, MapPin
} from 'lucide-react';
import { Student, Exam } from '../types';
import WhatsAppShareWizard from './WhatsAppShareWizard';
import EmailShareWizard from './EmailShareWizard';

interface CommunicationPanelProps {
  students: Student[];
  exams: Exam[];
  activeSystemAlert?: {
    type: 'tomorrow' | 'room' | 'updated' | 'cancelled' | null;
    subject: string;
    message: string;
    timestamp: string;
  } | null;
  onSetSystemAlert?: (alert: {
    type: 'tomorrow' | 'room' | 'updated' | 'cancelled' | null;
    subject: string;
    message: string;
    timestamp: string;
  } | null) => void;
}

export default function CommunicationPanel({ 
  students, 
  exams,
  activeSystemAlert,
  onSetSystemAlert
}: CommunicationPanelProps) {
  const [channel, setChannel] = useState<'Email' | 'WhatsApp'>('Email');
  const [recipientGroup, setRecipientGroup] = useState<'All' | 'Students' | 'Teachers' | 'Software Engineering'>('All');
  const [subject, setSubject] = useState('Examination Schedule & Seating Allocation Released');
  const [message, setMessage] = useState('Dear Student/Faculty,\n\nThe seating arrangements and invigilation schedule for the upcoming Semester Final Terminal Examination have been officially verified and uploaded to your respective portals. Please log in to view your details.\n\nWarm regards,\nOffice of the Registrar');
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  
  // Track active loaded template preset
  const [activePreset, setActivePreset] = useState<'tomorrow' | 'room' | 'updated' | 'cancelled' | null>(null);

  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [showIndividualWizard, setShowIndividualWizard] = useState(false);
  const [showIndividualEmailWizard, setShowIndividualEmailWizard] = useState(false);

  const selectedStudent = students.find(s => s.id === selectedStudentId) || students[0];

  useEffect(() => {
    if (students.length > 0 && !selectedStudentId) {
      setSelectedStudentId(students[0].id);
    }
  }, [students, selectedStudentId]);

  const handleLoadPreset = (type: 'tomorrow' | 'room' | 'updated' | 'cancelled') => {
    setActivePreset(type);
    if (type === 'tomorrow') {
      setSubject('URGENT: Reminder - Your Terminal Examination Scheduled for Tomorrow');
      setMessage('Dear Students,\n\nThis is an official reminder that your Semester Terminal Examination is scheduled for tomorrow. Please check your personalized dashboard to confirm your exact timing and seat allocation in Room 402.\n\nRequired Items:\n- Printed Admit Card (PDF)\n- Original Student Identification Card\n- Approved stationery items\n\nElectronic devices are strictly prohibited.\n\nRegistrar Office\nNational University of Technology (NUTECH)');
    } else if (type === 'room') {
      setSubject('CRITICAL UPDATE: Seating/Room Assignment Change Notice');
      setMessage('Dear Students,\n\nPlease be advised that the room assignment for the upcoming examination has been updated to ensure proper spacing and exam integrity.\n\n- New Venue: Lecture Room 402 (Advanced Seating Layout)\n- Timing: Unchanged (As per original schedule)\n\nPlease re-download your updated PDF Admit Card from the student portal to verify your new seating coordinate (e.g. C-04).\n\nRegistrar Office\nNational University of Technology (NUTECH)');
    } else if (type === 'updated') {
      setSubject('REVISED: Updated Semester Terminal Examination Schedule');
      setMessage('Dear Faculty and Students,\n\nThe Semester Terminal Examination Schedule has been officially updated by the Academic Council to resolve minor course conflicts.\n\nPlease log in to your Portal immediately to download the revised high-fidelity PDF Exam Schedule with updated course rosters and verified invigilator slots.\n\nRegistrar Office\nNational University of Technology (NUTECH)');
    } else if (type === 'cancelled') {
      setSubject('IMPORTANT: Cancellation / Postponement Notice of Scheduled Examination');
      setMessage('Dear Students and Faculty,\n\nPlease note that due to unavoidable administrative circumstances, the examination scheduled for tomorrow has been officially cancelled and postponed.\n\nThe revised makeup date and updated hall seating arrangements will be published on your student portal shortly. All other examinations on subsequent days will proceed as originally scheduled.\n\nWe apologize for any inconvenience caused.\n\nRegistrar Office\nNational University of Technology (NUTECH)');
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);

      // Trigger system wide dynamic broadcast matching the preset scenario
      if (onSetSystemAlert) {
        onSetSystemAlert({
          type: activePreset,
          subject,
          message,
          timestamp: 'Just now'
        });
      }

      setTimeout(() => {
        setSentSuccess(false);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Communication Portal</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Broadcast seating plans and schedules instantly through verified institutional channels.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Composition Form */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Compose Broadcast</h2>

          <form onSubmit={handleSend} className="space-y-4 text-xs">
            
            {/* Channel selection */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setChannel('Email')}
                className={`p-3 rounded-xl border-2 font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  channel === 'Email'
                    ? 'border-violet-600 bg-violet-50/20 text-violet-700 dark:text-violet-400'
                    : 'border-gray-200 dark:border-slate-800 text-gray-400 hover:text-gray-600'
                }`}
              >
                <Mail className="w-4 h-4" />
                Institutional Email
              </button>
              <button
                type="button"
                onClick={() => setChannel('WhatsApp')}
                className={`p-3 rounded-xl border-2 font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  channel === 'WhatsApp'
                    ? 'border-emerald-600 bg-emerald-50/20 text-emerald-700 dark:text-emerald-400'
                    : 'border-gray-200 dark:border-slate-800 text-gray-400 hover:text-gray-600'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Gateway
              </button>
            </div>

            {/* Individual Student Dispatch Gateway (Email) */}
            {channel === 'Email' && (
              <div className="p-4 bg-violet-50/50 dark:bg-slate-800/60 border border-violet-150 dark:border-slate-700 rounded-2xl space-y-3 mt-4 animate-fade-in">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  <span className="font-bold text-gray-900 dark:text-white">Individual Student Dispatch Gateway (Email)</span>
                </div>
                <p className="text-gray-500 leading-normal">
                  Generate a verified PDF schedule and dispatch it as an official attachment directly to the candidate's email inbox.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1 ml-1">Select Student</label>
                    <select
                      value={selectedStudentId}
                      onChange={(e) => setSelectedStudentId(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none"
                    >
                      {students.map(s => (
                        <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => setShowIndividualEmailWizard(true)}
                      className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-violet-600/10 cursor-pointer text-xs"
                    >
                      <Mail className="w-4 h-4" />
                      Generate & Email PDF
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Individual Student Dispatch Gateway */}
            {channel === 'WhatsApp' && (
              <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/25 border border-emerald-150 dark:border-emerald-900/40 rounded-2xl space-y-3 mt-4 animate-fade-in">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-bold text-gray-900 dark:text-white">Individual Student Dispatch Gateway</span>
                </div>
                <p className="text-gray-500 leading-normal">
                  Dispatch a personalized exam schedule PDF directly to an individual student's WhatsApp number.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1 ml-1">Select Student</label>
                    <select
                      value={selectedStudentId}
                      onChange={(e) => setSelectedStudentId(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none"
                    >
                      {students.map(s => (
                        <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => setShowIndividualWizard(true)}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-600/10 cursor-pointer text-xs"
                    >
                      <Share2 className="w-4 h-4" />
                      Generate & Share Schedule
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Presets / Templates */}
            <div className="space-y-2 p-4 bg-gray-50/50 dark:bg-slate-800/40 border border-gray-150 dark:border-slate-800 rounded-2xl">
              <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                ⚡ Quick-Select Template Presets
              </label>
              <p className="text-[11px] text-gray-500 mb-2">
                Click any preset to instantly pre-configure an official high-fidelity advisory notice.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => handleLoadPreset('tomorrow')}
                  className={`px-2.5 py-2 border rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer text-[11px] ${
                    activePreset === 'tomorrow'
                      ? 'bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-400 font-extrabold shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-750'
                  }`}
                >
                  <Bell className="w-3.5 h-3.5 text-amber-500" />
                  Exam Tomorrow
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadPreset('room')}
                  className={`px-2.5 py-2 border rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer text-[11px] ${
                    activePreset === 'room'
                      ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-700 dark:text-indigo-400 font-extrabold shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-750'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                  Room Changed
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadPreset('updated')}
                  className={`px-2.5 py-2 border rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer text-[11px] ${
                    activePreset === 'updated'
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-400 font-extrabold shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-750'
                  }`}
                >
                  <RefreshCw className="w-3.5 h-3.5 text-emerald-500" />
                  Schedule Updated
                </button>
                <button
                  type="button"
                  onClick={() => handleLoadPreset('cancelled')}
                  className={`px-2.5 py-2 border rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer text-[11px] ${
                    activePreset === 'cancelled'
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-400 font-extrabold shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-750'
                  }`}
                >
                  <X className="w-3.5 h-3.5 text-rose-500" />
                  Exam Cancelled
                </button>
              </div>
            </div>

            {/* Recipients */}
            <div>
              <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1.5 ml-1">Target Recipients</label>
              <select
                value={recipientGroup}
                onChange={(e: any) => setRecipientGroup(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none animate-none"
              >
                <option value="All">All Users (Students, Teachers, Admin)</option>
                <option value="Students">All Active Registered Students</option>
                <option value="Teachers">All Registered Teaching Staff</option>
                <option value="Software Engineering">Department of Software Engineering</option>
              </select>
            </div>

            {/* Subject (only for Email) */}
            {channel === 'Email' && (
              <div>
                <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1.5 ml-1">Email Subject</label>
                <input 
                  type="text" required value={subject} onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                />
              </div>
            )}

            {/* Content text */}
            <div>
              <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1.5 ml-1">Message Body</label>
              <textarea
                required rows={6} value={message} onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white leading-relaxed resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSending || sentSuccess}
              className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer ${
                channel === 'Email'
                  ? 'bg-violet-600 hover:bg-violet-700 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              {isSending ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Broadcasting...
                </>
              ) : sentSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Dispatched Successfully!
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Dispatch Broadcast
                </>
              )}
            </button>
          </form>
        </div>

        {/* Side guidelines */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm p-6 text-xs text-gray-500 leading-relaxed">
            <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-violet-500" />
              Broadcasting Standards
            </h3>
            <p className="mb-3">
              By dispatching seating registers, the system automates sending PDF admit cards to student emails and invigilator sheets to teachers.
            </p>
            <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-50 dark:bg-slate-800 p-2 rounded-lg">
              <BellRing className="w-4 h-4 text-violet-500 animate-pulse mr-1" />
              <span>Institutional gateway online</span>
            </div>
          </div>
        </div>

      </div>

      {selectedStudent && (
        <WhatsAppShareWizard
          isOpen={showIndividualWizard}
          onClose={() => setShowIndividualWizard(false)}
          student={selectedStudent}
          exams={exams}
        />
      )}

      {selectedStudent && (
        <EmailShareWizard
          isOpen={showIndividualEmailWizard}
          onClose={() => setShowIndividualEmailWizard(false)}
          student={selectedStudent}
          exams={exams}
        />
      )}

    </div>
  );
}
