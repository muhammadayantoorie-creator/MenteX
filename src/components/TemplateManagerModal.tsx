import React, { useState } from 'react';
import { 
  FileText, Mail, MessageSquare, Copy, Eye, Check, Save, Sparkles, X, Plus, Trash2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TemplateManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MessageTemplate {
  id: string;
  category: 'Seat Allocation' | 'Exam Schedule' | 'Teacher Duty' | 'Timetable' | 'Admit Card' | 'Attendance' | 'Room Change' | 'Emergency Notice';
  title: string;
  channel: 'EMAIL' | 'WHATSAPP' | 'BOTH';
  subject: string;
  body: string;
}

export default function TemplateManagerModal({ isOpen, onClose }: TemplateManagerModalProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState('tpl-1');
  const [isCopied, setIsCopied] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);

  const [templates, setTemplates] = useState<MessageTemplate[]>([
    {
      id: 'tpl-1',
      category: 'Seat Allocation',
      title: 'Candidate Seat Assignment Dispatch',
      channel: 'BOTH',
      subject: 'NUTECH Exam Seat Allocation Notice: {Course}',
      body: 'Dear {StudentName},\n\nYour seat allocation for {Course} on {ExamDate} ({Shift}) has been finalized.\n\n📍 Building & Room: {Room}\n🪑 Allocated Seat Number: {Seat}\n🏛️ Faculty/Dept: {Faculty} - {Department}\n\nPlease bring your printed Admit Card and NUTECH Student ID card.',
    },
    {
      id: 'tpl-2',
      category: 'Teacher Duty',
      title: 'Faculty Invigilation Duty Notification',
      channel: 'EMAIL',
      subject: 'Invigilation Duty Schedule: {ExamDate}',
      body: 'Respected Prof. {TeacherName},\n\nYou have been assigned invigilation duty for {Course} scheduled on {ExamDate} ({Shift}).\n\nLocation: Room {Room}\nDepartment: {Department}\n\nPlease report 20 minutes prior to session commencement.',
    },
    {
      id: 'tpl-3',
      category: 'Emergency Notice',
      title: 'Urgent Room / Timetable Change Alert',
      channel: 'WHATSAPP',
      subject: 'URGENT: NUTECH Exam Location Update for {Course}',
      body: '🚨 IMPORTANT NOTICE FOR {StudentName}:\n\nDue to unforeseen maintenance, the venue for {Course} on {ExamDate} has been shifted to Room {Room}.\n\nYour seat number remains {Seat}.\nPlease verify in your Student Portal.',
    },
  ]);

  const activeTemplate = templates.find((t) => t.id === selectedTemplateId) || templates[0];

  const [editedSubject, setEditedSubject] = useState(activeTemplate.subject);
  const [editedBody, setEditedBody] = useState(activeTemplate.body);

  const placeholders = [
    '{StudentName}',
    '{TeacherName}',
    '{Course}',
    '{Room}',
    '{Seat}',
    '{ExamDate}',
    '{Shift}',
    '{Department}',
    '{Faculty}',
  ];

  if (!isOpen) return null;

  const handleSelectTemplate = (tpl: MessageTemplate) => {
    setSelectedTemplateId(tpl.id);
    setEditedSubject(tpl.subject);
    setEditedBody(tpl.body);
  };

  const handleInsertPlaceholder = (ph: string) => {
    setEditedBody((prev) => prev + ' ' + ph);
  };

  const handleSave = () => {
    setTemplates((prev) =>
      prev.map((t) =>
        t.id === activeTemplate.id
          ? { ...t, subject: editedSubject, body: editedBody }
          : t
      )
    );
    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 2000);
  };

  // Compute live rendered preview with dummy variables
  const samplePreview = editedBody
    .replace(/{StudentName}/g, 'Alexander Wright')
    .replace(/{TeacherName}/g, 'Dr. Sarah Connor')
    .replace(/{Course}/g, 'CS-301 Algorithms')
    .replace(/{Room}/g, 'Hall 101')
    .replace(/{Seat}/g, 'A-12')
    .replace(/{ExamDate}/g, '2026-08-10')
    .replace(/{Shift}/g, 'Morning (09:00 AM)')
    .replace(/{Department}/g, 'Computer Science')
    .replace(/{Faculty}/g, 'Engineering & Computing');

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-5xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[88vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-extrabold tracking-tight">Email & WhatsApp Notification Template Manager</h3>
                <p className="text-[11px] text-orange-100 font-medium">
                  Dynamic Placeholder Injection, Multi-Channel Formatting & Live Previews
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

          {/* Main Layout Grid */}
          <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-slate-800">
            {/* Left Column: Template List */}
            <div className="p-4 bg-slate-50 dark:bg-slate-850 space-y-3 overflow-y-auto">
              <h4 className="font-bold text-gray-900 dark:text-white text-xs uppercase tracking-wider">
                Saved Templates ({templates.length})
              </h4>

              <div className="space-y-2">
                {templates.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => handleSelectTemplate(tpl)}
                    className={`w-full p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      tpl.id === selectedTemplateId
                        ? 'bg-white dark:bg-slate-800 border-orange-500 shadow-sm'
                        : 'bg-white/60 dark:bg-slate-900/40 border-gray-200/80 dark:border-slate-800 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono font-bold text-orange-600 dark:text-orange-400 uppercase">
                        {tpl.category}
                      </span>
                      <span className="text-[9px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-md font-bold text-gray-500">
                        {tpl.channel}
                      </span>
                    </div>
                    <p className="font-bold text-gray-900 dark:text-white text-xs truncate">{tpl.title}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Middle Column: Editor */}
            <div className="p-5 flex flex-col space-y-4 overflow-y-auto col-span-1">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-gray-900 dark:text-white text-xs uppercase">
                  Template Editor
                </h4>
                {showSaveToast && (
                  <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                    <Check className="w-3 h-3" /> Saved!
                  </span>
                )}
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 text-[10px] mb-1">Subject Line</label>
                <input
                  type="text"
                  value={editedSubject}
                  onChange={(e) => setEditedSubject(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-900 dark:text-white text-xs outline-hidden"
                />
              </div>

              {/* Placeholder Tags Bar */}
              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 text-[10px] mb-1">
                  Click to Insert Dynamic Placeholders
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {placeholders.map((ph) => (
                    <button
                      key={ph}
                      type="button"
                      onClick={() => handleInsertPlaceholder(ph)}
                      className="px-2 py-1 bg-orange-50 dark:bg-slate-800 hover:bg-orange-100 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-slate-700 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer"
                    >
                      + {ph}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                <label className="block font-bold text-gray-700 dark:text-gray-300 text-[10px] mb-1">Message Template Body</label>
                <textarea
                  value={editedBody}
                  onChange={(e) => setEditedBody(e.target.value)}
                  rows={8}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl font-mono text-xs text-gray-900 dark:text-white outline-hidden resize-none leading-relaxed flex-1"
                />
              </div>

              <button
                onClick={handleSave}
                className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save Template Changes
              </button>
            </div>

            {/* Right Column: Live Sample Render Preview */}
            <div className="p-5 bg-slate-50/80 dark:bg-slate-900 flex flex-col space-y-3 overflow-y-auto">
              <h4 className="font-extrabold text-gray-900 dark:text-white text-xs uppercase flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-orange-500" />
                Live Student/Faculty Preview
              </h4>

              <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm space-y-3 flex-1">
                <div className="pb-2 border-b border-gray-100 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">Subject</span>
                  <p className="font-bold text-gray-900 dark:text-white text-xs">
                    {editedSubject.replace(/{Course}/g, 'CS-301 Algorithms')}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">Rendered Body</span>
                  <pre className="whitespace-pre-wrap font-sans text-gray-700 dark:text-gray-200 leading-relaxed text-[11px]">
                    {samplePreview}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
