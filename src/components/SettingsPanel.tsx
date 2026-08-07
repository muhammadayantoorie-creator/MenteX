import React, { useState } from 'react';
import { 
  Settings, Landmark, Calendar, ShieldCheck, Mail, 
  MessageSquare, Sun, Moon, Sparkles, Check, Save 
} from 'lucide-react';
import { SystemSettings, AppTheme } from '../types';

interface SettingsPanelProps {
  settings: SystemSettings;
  onUpdateSettings: (newSettings: SystemSettings) => void;
  activeTheme: AppTheme;
  onChangeTheme: (theme: AppTheme) => void;
  currentUserRole: string;
  onChangeRole: (role: 'Admin' | 'Student' | 'Teacher') => void;
}

export default function SettingsPanel({ 
  settings, 
  onUpdateSettings,
  activeTheme,
  onChangeTheme,
  currentUserRole,
  onChangeRole
}: SettingsPanelProps) {
  // Local state copy
  const [univName, setUnivName] = useState(settings.universityName);
  const [academicYear, setAcademicYear] = useState(settings.academicYear);
  const [examSession, setExamSession] = useState(settings.examSession);
  const [defaultCap, setDefaultCap] = useState(settings.defaultRoomCapacity);
  const [senderEmail, setSenderEmail] = useState(settings.emailSender);
  const [whatsappGateway, setWhatsappGateway] = useState(settings.whatsappGateway);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      universityName: univName,
      academicYear,
      examSession,
      defaultRoomCapacity: Number(defaultCap),
      emailSender: senderEmail,
      whatsappGateway,
      theme: activeTheme,
      allowSelfScheduleDownload: settings.allowSelfScheduleDownload
    });

    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 2500);
  };

  return (
    <div className="space-y-6 animate-fade-in text-xs">
      
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Institutional Settings</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Configure global university parameters, academic seasons, email setups, and test workspace options.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Settings Form */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm p-6">
          <form onSubmit={handleSave} className="space-y-5">
            
            {/* Subsection 1: University Identity */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5 border-b border-gray-100 dark:border-slate-800 pb-2">
                <Landmark className="w-4 h-4 text-violet-500" />
                University Identity
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1 ml-1">University Name</label>
                  <input 
                    type="text" required value={univName} onChange={(e) => setUnivName(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1 ml-1">Default Room Capacity</label>
                  <input 
                    type="number" required value={defaultCap} onChange={(e) => setDefaultCap(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Subsection 2: Season Calendars */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5 border-b border-gray-100 dark:border-slate-800 pb-2">
                <Calendar className="w-4 h-4 text-sky-500" />
                Academic Parameters
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1 ml-1">Active Academic Year</label>
                  <input 
                    type="text" required value={academicYear} onChange={(e) => setAcademicYear(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1 ml-1">Exam Session Name</label>
                  <input 
                    type="text" required value={examSession} onChange={(e) => setExamSession(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Subsection 3: Communications */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5 border-b border-gray-100 dark:border-slate-800 pb-2">
                <Mail className="w-4 h-4 text-emerald-500" />
                Communications Integrations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1 ml-1">Default Sender Email</label>
                  <input 
                    type="email" required value={senderEmail} onChange={(e) => setSenderEmail(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1 ml-1">WhatsApp Broadcast ID</label>
                  <input 
                    type="text" required value={whatsappGateway} onChange={(e) => setWhatsappGateway(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80">
              <button
                type="submit"
                disabled={isSaved}
                className="px-5 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold flex items-center gap-2 shadow-sm transition-all cursor-pointer active:scale-98"
              >
                {isSaved ? (
                  <>
                    <Check className="w-4 h-4 animate-bounce" />
                    Settings Saved successfully!
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Configurations
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Workspace Testing Side rails */}
        <div className="space-y-6">

          {/* Enterprise Operations Suite */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm space-y-3">
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center justify-between">
              <span>Enterprise Management Tools</span>
              <span className="text-[10px] bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 font-mono font-bold px-2 py-0.5 rounded-full">v1.4.0</span>
            </h3>
            <p className="text-[11px] text-gray-400">Launch specialized enterprise operational modules directly.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: '2fa' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                🔐 2FA Security
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'branding' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                🏛️ Branding Panel
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'bulk' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                📊 Bulk Import/Export
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'notifications' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                🔔 Notifications
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'analytics' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                📈 Analytics
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'reports' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                📋 Smart Reports
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'health' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                ⚡ System Health
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'conflicts' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                ⚠️ Conflict Audit
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'seat-simulator' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                🎯 Seat Simulator
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'campus-nav' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                🧭 Campus Pathfinder
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'templates' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                ✉️ Template Manager
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'bulk-print' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                🖨️ Bulk Print Center
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'live-command' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                📡 Live Command Center
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'doc-center' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                📁 Document Vault
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'security-center' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer"
              >
                🛡️ Security Center
              </button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-enterprise-modal', { detail: 'seat-editor' }))}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-orange-500 font-bold text-gray-800 dark:text-gray-200 text-left transition-all cursor-pointer col-span-1 sm:col-span-2 text-center"
              >
                🗺️ Visual Seat Map Editor
              </button>
            </div>
          </div>
          
          {/* Theme Selection */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm">
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">Live Institutional Theme</h3>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onChangeTheme('sunrise')}
                className={`p-3 rounded-xl border-2 font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTheme === 'sunrise' || activeTheme === 'light'
                    ? 'border-orange-500 bg-orange-50 text-orange-950 shadow-xs'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-orange-300'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-orange-600" />
                  <span className="text-xs font-black text-gray-900">Sunrise</span>
                </div>
                <span className="text-[10px] text-gray-500 font-medium">Orange + White</span>
              </button>

              <button
                type="button"
                onClick={() => onChangeTheme('mint')}
                className={`p-3 rounded-xl border-2 font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTheme === 'mint'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-xs'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-black text-gray-900">Fresh Mint</span>
                </div>
                <span className="text-[10px] text-gray-500 font-medium">Light Green + White</span>
              </button>
            </div>
          </div>

          {/* Persona quick switch for preview */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm space-y-3">
            <h3 className="font-bold text-gray-900 dark:text-white">Workspace Tester Mode</h3>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Switch user personas instantly to preview how Student and Teacher portals respond under the current configurations.
            </p>
            <div className="space-y-1.5">
              {(['Admin', 'Student', 'Teacher'] as const).map(role => (
                <button
                  key={role}
                  type="button"
                  onClick={() => onChangeRole(role)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    currentUserRole === role
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'hover:bg-gray-50 dark:hover:bg-slate-800/50 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {role} Portal View
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
