import React, { useState } from 'react';
import { Bell, Clock, Send, CheckCircle2, Mail, MessageSquare, Smartphone, Sliders, X, Calendar, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NotificationSchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface ScheduledRule {
  id: string;
  triggerEvent: string;
  channels: ('EMAIL' | 'WHATSAPP' | 'IN_APP')[];
  enabled: boolean;
  recipients: string;
}

export default function NotificationSchedulerModal({ isOpen, onClose }: NotificationSchedulerModalProps) {
  const [rules, setRules] = useState<ScheduledRule[]>([
    {
      id: 'rule-1',
      triggerEvent: '24 Hours Before Exam',
      channels: ['EMAIL', 'WHATSAPP', 'IN_APP'],
      enabled: true,
      recipients: 'Enrolled Students & Invigilators',
    },
    {
      id: 'rule-2',
      triggerEvent: '12 Hours Before Exam',
      channels: ['WHATSAPP', 'IN_APP'],
      enabled: true,
      recipients: 'Enrolled Students',
    },
    {
      id: 'rule-3',
      triggerEvent: '1 Hour Before Exam',
      channels: ['IN_APP', 'WHATSAPP'],
      enabled: true,
      recipients: 'Assigned Invigilators',
    },
    {
      id: 'rule-4',
      triggerEvent: 'Seat Allocation Published',
      channels: ['EMAIL', 'IN_APP'],
      enabled: true,
      recipients: 'All Students & Department Heads',
    },
    {
      id: 'rule-5',
      triggerEvent: 'Room or Venue Changed',
      channels: ['WHATSAPP', 'IN_APP', 'EMAIL'],
      enabled: true,
      recipients: 'Affected Candidates & Duty Staff',
    },
    {
      id: 'rule-6',
      triggerEvent: 'Exam Cancelled / Rescheduled',
      channels: ['EMAIL', 'WHATSAPP', 'IN_APP'],
      enabled: true,
      recipients: 'All Registered Candidates',
    },
  ]);

  const [testSent, setTestSent] = useState<string | null>(null);

  if (!isOpen) return null;

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const handleTestBroadcast = (ruleTitle: string) => {
    setTestSent(ruleTitle);
    setTimeout(() => setTestSent(null), 3000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold">Automated Notification Scheduler</h3>
                <p className="text-[11px] text-orange-100 font-medium">Multi-channel Reminders, Seat Alerts & Schedule Broadcasting</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Test Toast Alert */}
          {testSent && (
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border-b border-emerald-200 text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Test broadcast triggered for: {testSent} via Email & WhatsApp queue.</span>
            </div>
          )}

          {/* Rules List */}
          <div className="flex-1 p-6 overflow-y-auto space-y-3">
            {rules.map((rule) => (
              <div
                key={rule.id}
                className="p-4 bg-white dark:bg-slate-800/80 rounded-2xl border border-gray-200/80 dark:border-slate-700 flex items-center justify-between gap-4 shadow-2xs hover:border-orange-300 transition-all"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <h4 className="font-bold text-gray-900 dark:text-white text-xs">{rule.triggerEvent}</h4>
                  </div>
                  <p className="text-[10px] text-gray-500 font-medium">Recipients: {rule.recipients}</p>

                  <div className="flex items-center gap-2 pt-1">
                    {rule.channels.includes('EMAIL') && (
                      <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 rounded-md font-mono text-[9px] font-bold flex items-center gap-1">
                        <Mail className="w-2.5 h-2.5" /> Email
                      </span>
                    )}
                    {rule.channels.includes('WHATSAPP') && (
                      <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-md font-mono text-[9px] font-bold flex items-center gap-1">
                        <MessageSquare className="w-2.5 h-2.5" /> WhatsApp
                      </span>
                    )}
                    {rule.channels.includes('IN_APP') && (
                      <span className="px-2 py-0.5 bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 rounded-md font-mono text-[9px] font-bold flex items-center gap-1">
                        <Smartphone className="w-2.5 h-2.5" /> In-App
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleTestBroadcast(rule.triggerEvent)}
                    className="p-2 bg-slate-100 dark:bg-slate-700 hover:bg-orange-50 text-gray-700 dark:text-gray-200 rounded-xl font-bold flex items-center gap-1 text-[10px] transition-colors cursor-pointer"
                    title="Test Run"
                  >
                    <Play className="w-3 h-3 text-orange-600" />
                    Test
                  </button>

                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`px-3 py-1.5 rounded-xl font-bold text-[10px] transition-all cursor-pointer ${
                      rule.enabled
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'bg-gray-200 dark:bg-slate-700 text-gray-500'
                    }`}
                  >
                    {rule.enabled ? 'Active' : 'Disabled'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
