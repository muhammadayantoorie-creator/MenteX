import React, { useState } from 'react';
import { ShieldCheck, Key, QrCode, Smartphone, Mail, Download, Check, Copy, AlertCircle, X, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TwoFactorModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string;
  on2FAEnabled?: () => void;
}

export default function TwoFactorModal({ isOpen, onClose, userEmail, on2FAEnabled }: TwoFactorModalProps) {
  const [method, setMethod] = useState<'APP' | 'EMAIL'>('APP');
  const [step, setStep] = useState<'SELECT' | 'SETUP' | 'VERIFY' | 'SUCCESS'>('SELECT');
  const [verificationCode, setVerificationCode] = useState('');
  const [backupCodes] = useState<string[]>([
    'EXAM-9821-4401',
    'EXAM-7720-3119',
    'EXAM-5102-8834',
    'EXAM-1294-7603',
    'EXAM-6638-9021',
    'EXAM-3011-5498',
  ]);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationCode.length >= 4) {
      setStep('SUCCESS');
      if (on2FAEnabled) on2FAEnabled();
    }
  };

  const handleCopyCodes = () => {
    navigator.clipboard.writeText(backupCodes.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden relative text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-6 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold">Two-Factor Security (2FA)</h3>
                <p className="text-[11px] text-orange-100 font-medium">Protect your university exam credentials</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-5">
            {step === 'SELECT' && (
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                  Select a multi-factor authentication method to secure your account logins and administrative actions.
                </p>

                <div className="space-y-2.5">
                  <button
                    onClick={() => {
                      setMethod('APP');
                      setStep('SETUP');
                    }}
                    className="w-full p-3.5 rounded-2xl border-2 border-orange-500/40 bg-orange-50/50 dark:bg-orange-950/20 hover:border-orange-500 flex items-center justify-between text-left transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-orange-600 text-white flex items-center justify-center">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">Authenticator App (TOTP)</h4>
                        <p className="text-[10px] text-gray-500">Google Authenticator, Microsoft Authenticator, Authy</p>
                      </div>
                    </div>
                    <span className="text-orange-600 font-bold">Configure →</span>
                  </button>

                  <button
                    onClick={() => {
                      setMethod('EMAIL');
                      setStep('VERIFY');
                    }}
                    className="w-full p-3.5 rounded-2xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-800 hover:border-gray-300 flex items-center justify-between text-left transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-700 text-white flex items-center justify-center">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">Email Verification Code</h4>
                        <p className="text-[10px] text-gray-500">Send 6-digit OTP code to {userEmail || 'registered email'}</p>
                      </div>
                    </div>
                    <span className="text-gray-400 font-bold">Select →</span>
                  </button>
                </div>
              </div>
            )}

            {step === 'SETUP' && (
              <div className="space-y-4 text-center">
                <p className="text-gray-600 dark:text-gray-300">
                  Scan this QR code in your Authenticator app or enter the setup key manually:
                </p>

                {/* QR Simulation Box */}
                <div className="p-4 bg-white border-2 border-gray-200 rounded-2xl inline-block shadow-inner mx-auto">
                  <div className="w-36 h-36 bg-slate-900 rounded-xl flex flex-col items-center justify-center text-white p-2">
                    <QrCode className="w-20 h-20 text-orange-400" />
                    <span className="text-[9px] font-mono mt-1 text-gray-400">MENTEX-KEY-9021</span>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl font-mono text-[11px] text-gray-700 dark:text-gray-200 font-bold flex items-center justify-between">
                  <span>Secret Key: JBSWY3DPEHPK3PXP</span>
                  <button onClick={() => navigator.clipboard.writeText('JBSWY3DPEHPK3PXP')} className="text-orange-600 font-sans cursor-pointer">
                    Copy
                  </button>
                </div>

                <button
                  onClick={() => setStep('VERIFY')}
                  className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Next: Enter Verification Code
                </button>
              </div>
            )}

            {step === 'VERIFY' && (
              <form onSubmit={handleVerify} className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300 font-medium">
                  Enter the 6-digit passcode generated by your authentication method:
                </p>

                <input
                  type="text"
                  maxLength={6}
                  required
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  placeholder="123456"
                  className="w-full p-3 text-center text-2xl font-mono tracking-widest bg-slate-50 dark:bg-slate-800 border-2 border-orange-500/40 rounded-2xl outline-hidden focus:border-orange-500 text-gray-900 dark:text-white"
                />

                <button
                  type="submit"
                  disabled={verificationCode.length < 4}
                  className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Verify & Activate 2FA
                </button>
              </form>
            )}

            {step === 'SUCCESS' && (
              <div className="space-y-4 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <h4 className="text-base font-bold text-gray-900 dark:text-white">2FA Activated Successfully!</h4>
                <p className="text-gray-500 text-[11px]">
                  Store these emergency recovery codes in a safe place. If you lose access to your device, you can use these codes to regain access.
                </p>

                <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl grid grid-cols-2 gap-2 font-mono text-[11px]">
                  {backupCodes.map((code, idx) => (
                    <span key={idx} className="p-1 bg-white dark:bg-slate-900 rounded-lg text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-slate-700">
                      {code}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleCopyCodes}
                    className="flex-1 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" /> {copied ? 'Copied!' : 'Copy Codes'}
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
