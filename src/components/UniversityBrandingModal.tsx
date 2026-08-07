import React, { useState } from 'react';
import { School, Image, Palette, FileText, CheckCircle2, Save, X, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import MentexLogo from './MentexLogo';

interface UniversityBrandingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveBranding?: (branding: any) => void;
}

export default function UniversityBrandingModal({
  isOpen,
  onClose,
  onSaveBranding,
}: UniversityBrandingModalProps) {
  const [uniName, setUniName] = useState('National University of Technology');
  const [shortName, setShortName] = useState('NUTECH');
  const [logoUrl, setLogoUrl] = useState('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=200');
  const [academicSession, setAcademicSession] = useState('Fall 2026 - Spring 2027');
  const [primaryColor, setPrimaryColor] = useState('#ea580c');
  const [emailFooter, setEmailFooter] = useState('Office of the Controller of Examinations, NUTECH Campus, Islamabad, Pakistan');
  const [pdfHeader, setPdfHeader] = useState('NATIONAL UNIVERSITY OF TECHNOLOGY - OFFICIAL EXAMINATION CONTROLLER');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const config = {
      uniName,
      shortName,
      logoUrl,
      academicSession,
      primaryColor,
      emailFooter,
      pdfHeader,
    };

    localStorage.setItem('mentex_branding', JSON.stringify(config));
    if (onSaveBranding) onSaveBranding(config);

    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <MentexLogo variant="icon" size="custom" customHeight={40} />
              <div>
                <h3 className="text-base font-bold">University Branding & Identity Control</h3>
                <p className="text-[11px] text-orange-100 font-medium">Customize Logos, PDF Headers, Color Themes & Academic Sessions</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSave} className="flex-1 p-6 overflow-y-auto space-y-4">
            {saved && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 text-emerald-800 dark:text-emerald-300 font-bold rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Branding configuration successfully updated across all portals!</span>
              </div>
            )}

            {/* Core MenteX Engine Lockup Card */}
            <div className="p-4 bg-slate-950 text-white rounded-2xl border border-emerald-500/30 flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <MentexLogo variant="appIcon" size="custom" customHeight={40} />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-white">MenteX Engine Core</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-bold">
                      Verified Brand
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400">AI-Powered Examination Infrastructure Lockup</p>
                </div>
              </div>
              <MentexLogo variant="horizontal" size="sm" dark />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Official University Full Name</label>
              <input
                type="text"
                required
                value={uniName}
                onChange={(e) => setUniName(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Abbreviation / Short Name</label>
                <input
                  type="text"
                  required
                  value={shortName}
                  onChange={(e) => setShortName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Active Academic Session</label>
                <input
                  type="text"
                  required
                  value={academicSession}
                  onChange={(e) => setAcademicSession(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Official University Logo URL</label>
              <input
                type="url"
                required
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">PDF & Official Document Header Text</label>
              <input
                type="text"
                required
                value={pdfHeader}
                onChange={(e) => setPdfHeader(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-bold mb-1">Email & Admit Card Footer Text</label>
              <textarea
                rows={2}
                required
                value={emailFooter}
                onChange={(e) => setEmailFooter(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white resize-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-200 font-bold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save Branding Changes
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
