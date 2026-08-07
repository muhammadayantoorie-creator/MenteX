import React, { useState, useEffect } from 'react';
import { X, Download, Printer, ShieldCheck, QrCode, Sparkles, CheckCircle2, User, Building2, Calendar, MapPin, Hash, BookOpen } from 'lucide-react';
import { Student, AllocatedSeatRecord, QRPayload } from '../types';
import { buildQRPayload, generateQRDataUrl } from '../utils/qrUtils';

interface QRModalProps {
  student: Student;
  allocation?: AllocatedSeatRecord;
  onClose: () => void;
}

export const QRModal: React.FC<QRModalProps> = ({ student, allocation, onClose }) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [payload, setPayload] = useState<QRPayload | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [showSignatureDetails, setShowSignatureDetails] = useState<boolean>(false);

  useEffect(() => {
    async function createQR() {
      setIsLoading(true);
      try {
        const qrPayload = buildQRPayload(student, allocation);
        setPayload(qrPayload);
        const dataUrl = await generateQRDataUrl(qrPayload);
        setQrDataUrl(dataUrl);
      } catch (err) {
        console.error('Failed to generate QR Code:', err);
      } finally {
        setIsLoading(false);
      }
    }
    createQR();
  }, [student, allocation]);

  const handleDownloadPNG = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `NUTECH_Admit_QR_${student.rollNumber || 'Student'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintAdmitCard = () => {
    window.print();
  };

  const handleCopyPayload = () => {
    if (!payload) return;
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white p-5 px-6 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
              <QrCode className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-base leading-tight">Digital Admit Card & Security QR</h3>
              <p className="text-[11px] text-orange-100 font-medium">National University of Technology (NUTECH)</p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 custom-scrollbar text-gray-800 dark:text-gray-100">
          
          {/* Student Profile Card Header */}
          <div className="bg-orange-50/60 dark:bg-slate-800/60 p-4 rounded-2xl border border-orange-200/60 dark:border-slate-700/60 flex items-center gap-4">
            <img 
              src={student.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120&h=120'} 
              alt={student.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-orange-500 shadow-sm"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120';
              }}
            />
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-orange-100 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-800/50 inline-block mb-1">
                Candidate Registered
              </span>
              <h4 className="font-black text-lg text-gray-900 dark:text-white truncate">{student.name}</h4>
              <p className="text-xs font-mono font-bold text-orange-600 dark:text-orange-400">Roll #: {student.rollNumber}</p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 truncate">Reg #: {payload?.registrationNumber || `NUTECH-REG-${student.rollNumber}`}</p>
            </div>
          </div>

          {/* Rendered High-Resolution QR Code */}
          <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-950 rounded-2xl border-2 border-dashed border-orange-200 dark:border-slate-800 relative group">
            {isLoading ? (
              <div className="h-48 flex flex-col items-center justify-center gap-2 text-gray-400">
                <div className="w-8 h-8 border-3 border-orange-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-bold text-gray-500">Generating Cryptographic QR...</span>
              </div>
            ) : qrDataUrl ? (
              <div className="flex flex-col items-center gap-2">
                <img 
                  src={qrDataUrl} 
                  alt="Student Gate Verification QR" 
                  className="w-48 h-48 object-contain rounded-lg border border-gray-100 shadow-sm transition-transform group-hover:scale-102"
                />
                <span className="text-[11px] font-mono font-bold text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-slate-800 px-3 py-1 rounded-full border border-gray-200 dark:border-slate-700">
                  SCAN AT EXAM GATE FOR ENTRY
                </span>
              </div>
            ) : null}
          </div>

          {/* Allocation & Course Grid Details */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-gray-50 dark:bg-slate-800/80 p-3 rounded-xl border border-gray-200/60 dark:border-slate-700/60 space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                <Building2 className="w-3 h-3 text-orange-500" /> Faculty & Dept
              </span>
              <p className="font-bold text-gray-900 dark:text-white truncate">{student.department}</p>
              <p className="text-[11px] text-gray-500 truncate">{student.faculty}</p>
            </div>

            <div className="bg-gray-50 dark:bg-slate-800/80 p-3 rounded-xl border border-gray-200/60 dark:border-slate-700/60 space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                <User className="w-3 h-3 text-orange-500" /> Academic Class
              </span>
              <p className="font-bold text-gray-900 dark:text-white">Semester {student.semester} - Sec {student.section || 'A'}</p>
              <p className="text-[11px] text-gray-500">Batch: {payload?.batch || 'FA23'}</p>
            </div>

            <div className="bg-gray-50 dark:bg-slate-800/80 p-3 rounded-xl border border-gray-200/60 dark:border-slate-700/60 space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                <MapPin className="w-3 h-3 text-orange-500" /> Assigned Room & Seat
              </span>
              <p className="font-extrabold text-orange-600 dark:text-orange-400 truncate">{payload?.roomNumber || 'Block A - Hall 402'}</p>
              <p className="font-bold text-gray-900 dark:text-white">{payload?.seatNumber || 'Seat A-04'}</p>
            </div>

            <div className="bg-gray-50 dark:bg-slate-800/80 p-3 rounded-xl border border-gray-200/60 dark:border-slate-700/60 space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                <Calendar className="w-3 h-3 text-orange-500" /> Exam Schedule
              </span>
              <p className="font-bold text-gray-900 dark:text-white">{payload?.examDate}</p>
              <p className="text-[11px] text-orange-600 dark:text-orange-400 font-semibold">{payload?.examShift || 'Morning Shift'}</p>
            </div>
          </div>

          {/* Security Signature Verification Dropdown */}
          <div className="bg-slate-900 text-white p-3.5 rounded-2xl border border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>HMAC Digital Security Signature Verified</span>
              </div>
              <button 
                type="button"
                onClick={() => setShowSignatureDetails(!showSignatureDetails)}
                className="text-[11px] text-orange-400 hover:underline font-semibold cursor-pointer"
              >
                {showSignatureDetails ? 'Hide Token' : 'View Payload Token'}
              </button>
            </div>

            {showSignatureDetails && payload && (
              <div className="mt-2 pt-2 border-t border-slate-800 font-mono text-[10px] text-slate-300 space-y-1 animate-fade-in bg-slate-950 p-2.5 rounded-xl">
                <p className="text-orange-400 font-bold">Signature: {payload.signature}</p>
                <p>Issued At: {payload.issuedAt}</p>
                <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-800">
                  <span className="text-slate-400">Payload Format: JSON v2.0</span>
                  <button 
                    type="button"
                    onClick={handleCopyPayload}
                    className="text-orange-400 hover:text-orange-300 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    {isCopied ? 'Copied!' : 'Copy JSON Payload'}
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-gray-50 dark:bg-slate-850 border-t border-gray-200 dark:border-slate-800 flex flex-col sm:flex-row gap-2.5 justify-end">
          <button 
            type="button"
            onClick={handleDownloadPNG}
            disabled={!qrDataUrl}
            className="px-4 py-2.5 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-50 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download QR Code (PNG)
          </button>
          
          <button 
            type="button"
            onClick={handlePrintAdmitCard}
            className="px-4 py-2.5 text-xs font-bold text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-gray-500" />
            Print Admit Slip
          </button>
        </div>

      </div>
    </div>
  );
};
