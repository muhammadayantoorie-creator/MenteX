import React, { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { 
  X, Camera, Upload, AlertTriangle, CheckCircle2, ShieldAlert, Clock, 
  UserCheck, Search, QrCode, Sparkles, RefreshCw, Volume2, User, Building2, MapPin, Calendar, Lock
} from 'lucide-react';
import { Student, AllocatedSeatRecord, QRAttendanceRecord, QRPayload } from '../types';
import { verifyAndRecordQRAttendance, VerificationResult, getAttendanceLogs, buildQRPayload } from '../utils/qrUtils';

interface QRScannerModalProps {
  students: Student[];
  onClose: () => void;
  onAttendanceUpdated?: () => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({ students, onClose, onAttendanceUpdated }) => {
  const [activeTab, setActiveTab] = useState<'camera' | 'upload' | 'manual'>('camera');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isScanningCamera, setIsScanningCamera] = useState<boolean>(false);
  const [lastScanResult, setLastScanResult] = useState<VerificationResult | null>(null);
  const [manualCodeInput, setManualCodeInput] = useState<string>('');
  const [selectedDemoStudentId, setSelectedDemoStudentId] = useState<string>('');
  const [attendanceLogs, setAttendanceLogs] = useState<QRAttendanceRecord[]>(getAttendanceLogs());
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const scannerContainerId = 'qr-reader-viewport';
  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);

  // Play audio sound on scan
  const playAudioFeedback = (isSuccess: boolean) => {
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = isSuccess ? 'sine' : 'sawtooth';
      osc.frequency.setValueAtTime(isSuccess ? 880 : 300, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch {
      // Audio fallback silent
    }
  };

  const handleScanSuccess = async (decodedText: string) => {
    setIsProcessing(true);
    try {
      // Call local & server verification logic
      const result = verifyAndRecordQRAttendance(decodedText, 'Invigilator Gate Command');
      
      // Also sync to backend Express endpoint
      fetch('/api/v1/qr/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qrText: decodedText, scannedBy: 'Invigilator Gate' })
      }).catch(() => {});

      setLastScanResult(result);
      setAttendanceLogs(getAttendanceLogs());
      playAudioFeedback(result.isValid);

      if (onAttendanceUpdated) {
        onAttendanceUpdated();
      }
    } finally {
      setIsProcessing(false);
    }
  };

  // Start Camera
  useEffect(() => {
    let html5QrCode: Html5Qrcode | null = null;

    if (activeTab === 'camera') {
      setCameraError(null);
      
      // Allow slight DOM delay for element mounting
      const timer = setTimeout(() => {
        try {
          const container = document.getElementById(scannerContainerId);
          if (!container) return;

          html5QrCode = new Html5Qrcode(scannerContainerId);
          html5QrCodeRef.current = html5QrCode;

          html5QrCode.start(
            { facingMode: 'environment' },
            { fps: 10, qrbox: { width: 250, height: 250 } },
            (decodedText) => {
              handleScanSuccess(decodedText);
            },
            () => {}
          ).then(() => {
            setIsScanningCamera(true);
          }).catch((err) => {
            console.warn('Camera initiation notice:', err);
            setCameraError('Camera access unavailable or blocked in iframe. Please use Image Upload or Quick Code Input mode below.');
            setIsScanningCamera(false);
          });
        } catch (e) {
          setCameraError('Camera initialization failed. Switch to Image Upload or Manual Input.');
        }
      }, 300);

      return () => {
        clearTimeout(timer);
        if (html5QrCodeRef.current) {
          html5QrCodeRef.current.stop().catch(() => {}).finally(() => {
            html5QrCodeRef.current = null;
            setIsScanningCamera(false);
          });
        }
      };
    }
  }, [activeTab]);

  // Handle Image File Upload Scan
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    try {
      const html5QrCode = new Html5Qrcode('file-scanner-temp');
      const decodedText = await html5QrCode.scanFile(file, true);
      handleScanSuccess(decodedText);
    } catch (err) {
      setLastScanResult({
        isValid: false,
        status: 'CORRUPTED',
        errorMessage: 'Could not detect or decode a valid QR Code in the uploaded image file.'
      });
      playAudioFeedback(false);
    } finally {
      setIsProcessing(false);
    }
  };

  // Handle Manual Code / Demo Student Submission
  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDemoStudentId) {
      const st = students.find(s => s.id === selectedDemoStudentId);
      if (st) {
        const payload = buildQRPayload(st);
        handleScanSuccess(JSON.stringify(payload));
        return;
      }
    }
    if (manualCodeInput) {
      handleScanSuccess(manualCodeInput);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white p-5 px-6 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-black text-lg leading-tight flex items-center gap-2">
                QR Exam Gate Verification Scanner
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full uppercase font-black tracking-wider border border-white/30">
                  LIVE GATE
                </span>
              </h3>
              <p className="text-xs text-orange-100 font-medium">Verify Candidate Admit Cards & Record Real-time Attendance</p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation Controls */}
        <div className="p-3 bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-800 flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('camera')}
            className={`flex-1 py-2 px-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'camera' 
                ? 'bg-orange-600 text-white shadow-md' 
                : 'bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-100'
            }`}
          >
            <Camera className="w-4 h-4" />
            Live Camera Feed
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-2 px-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'upload' 
                ? 'bg-orange-600 text-white shadow-md' 
                : 'bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-100'
            }`}
          >
            <Upload className="w-4 h-4" />
            Upload Image QR
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('manual')}
            className={`flex-1 py-2 px-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'manual' 
                ? 'bg-orange-600 text-white shadow-md' 
                : 'bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-100'
            }`}
          >
            <Search className="w-4 h-4" />
            Quick Code / Demo Simulator
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-5 custom-scrollbar text-gray-800 dark:text-gray-100">
          
          {/* TAB 1: Live Camera Feed */}
          {activeTab === 'camera' && (
            <div className="space-y-3">
              <div className="relative w-full min-h-[280px] bg-slate-950 rounded-2xl overflow-hidden border-2 border-orange-500/50 flex items-center justify-center shadow-2xl group">
                <div id={scannerContainerId} className="w-full max-w-sm rounded-xl overflow-hidden relative z-10" />

                {/* Animated Laser Scanning Beam Overlay */}
                <div className="absolute inset-x-8 top-12 bottom-12 border-2 border-emerald-400/40 rounded-2xl pointer-events-none z-20 flex flex-col justify-between p-2">
                  <div className="flex justify-between">
                    <span className="w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
                    <span className="w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
                  </div>
                  {/* Laser Beam */}
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_rgba(52,211,153,0.8)] animate-pulse" />
                  <div className="flex justify-between">
                    <span className="w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
                    <span className="w-4 h-4 border-b-2 border-r-2 border-emerald-400" />
                  </div>
                </div>

                {cameraError && (
                  <div className="p-5 text-center text-xs space-y-2 text-orange-200 max-w-md relative z-30">
                    <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto animate-bounce" />
                    <p className="font-bold text-sm text-white">{cameraError}</p>
                    <div className="flex justify-center gap-2 pt-2">
                      <button 
                        type="button" 
                        onClick={() => setActiveTab('upload')}
                        className="px-3 py-1.5 bg-orange-600 text-white rounded-lg font-bold text-xs hover:bg-orange-700 cursor-pointer"
                      >
                        Use File Upload
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setActiveTab('manual')}
                        className="px-3 py-1.5 bg-white/20 text-white rounded-lg font-bold text-xs hover:bg-white/30 cursor-pointer"
                      >
                        Select Demo Student
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <p className="text-[11px] text-center text-gray-500 dark:text-gray-400">
                Point camera at student admit card QR code. Scans occur automatically.
              </p>
            </div>
          )}

          {/* TAB 2: Image File Upload */}
          {activeTab === 'upload' && (
            <div className="space-y-3">
              <div id="file-scanner-temp" className="hidden" />
              <label className="border-2 border-dashed border-orange-300 dark:border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-orange-500 transition-all bg-orange-50/40 dark:bg-slate-800/40">
                <Upload className="w-10 h-10 text-orange-500 mb-2" />
                <span className="font-bold text-sm text-gray-900 dark:text-white">Upload QR Code Image or Admit Slip Screenshot</span>
                <span className="text-xs text-gray-500 mt-1">Supports PNG, JPG, JPEG files</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          )}

          {/* TAB 3: Quick Code / Demo Simulator */}
          {activeTab === 'manual' && (
            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div className="bg-orange-50 dark:bg-slate-800 p-4 rounded-2xl border border-orange-200 dark:border-slate-700 space-y-3">
                <h4 className="font-bold text-xs text-orange-900 dark:text-orange-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-orange-500" /> Test Gate Check-in with Sample Student
                </h4>
                <div className="flex gap-2">
                  <select
                    value={selectedDemoStudentId}
                    onChange={(e) => setSelectedDemoStudentId(e.target.value)}
                    className="flex-1 p-2.5 text-xs rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-medium"
                  >
                    <option value="">-- Select Enrolled Candidate --</option>
                    {students.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.name} ({st.rollNumber}) - {st.department}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    disabled={!selectedDemoStudentId}
                    className="px-4 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl transition-all disabled:opacity-50 cursor-pointer"
                  >
                    Simulate Gate Scan
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300">Or Paste Raw QR JSON / Barcode String:</label>
                <textarea
                  value={manualCodeInput}
                  onChange={(e) => setManualCodeInput(e.target.value)}
                  placeholder={`{"studentId":"STD-FA23-BSE-042","rollNumber":"FA23-BSE-042","studentName":"Muhammad Ahmad"...}`}
                  rows={3}
                  className="w-full p-3 text-xs font-mono rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
                <button
                  type="submit"
                  disabled={!manualCodeInput.trim()}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-all disabled:opacity-50 cursor-pointer"
                >
                  Verify & Record QR Code
                </button>
              </div>
            </form>
          )}

          {/* VERIFICATION RESULT PANEL */}
          {lastScanResult && (
            <div className={`p-5 rounded-2xl border-2 space-y-4 animate-fade-in ${
              lastScanResult.isValid 
                ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200' 
                : lastScanResult.status === 'DUPLICATE_SCAN'
                ? 'bg-amber-50/90 dark:bg-amber-950/40 border-amber-500 text-amber-950 dark:text-amber-200'
                : 'bg-red-50/90 dark:bg-red-950/40 border-red-500 text-red-950 dark:text-red-200'
            }`}>
              
              {/* Header Status Tag */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {lastScanResult.isValid ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  ) : lastScanResult.status === 'DUPLICATE_SCAN' ? (
                    <Clock className="w-6 h-6 text-amber-600" />
                  ) : (
                    <ShieldAlert className="w-6 h-6 text-red-600" />
                  )}
                  <div>
                    <h4 className="font-extrabold text-base uppercase tracking-wider">
                      {lastScanResult.status.replace('_', ' ')}
                    </h4>
                    <p className="text-xs font-medium opacity-90">{lastScanResult.errorMessage || 'Scan successfully processed.'}</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-white/60 dark:bg-black/30 border border-current">
                  {lastScanResult.scannedAt || 'JUST NOW'}
                </span>
              </div>

              {/* Student Identification Profile Card if payload retrieved */}
              {lastScanResult.payload && (
                <div className="bg-white/80 dark:bg-slate-900/80 p-4 rounded-xl border border-current/20 space-y-3 text-gray-900 dark:text-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-950 text-orange-700 font-black text-lg flex items-center justify-center border border-orange-300">
                      {lastScanResult.payload.studentName.charAt(0)}
                    </div>
                    <div>
                      <h5 className="font-extrabold text-base text-gray-900 dark:text-white">{lastScanResult.payload.studentName}</h5>
                      <p className="text-xs font-mono font-bold text-orange-600 dark:text-orange-400">Roll #: {lastScanResult.payload.rollNumber}</p>
                      <p className="text-[11px] text-gray-500">Reg #: {lastScanResult.payload.registrationNumber}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs pt-2 border-t border-gray-200 dark:border-slate-800">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase block">Dept / Faculty</span>
                      <span className="font-bold text-gray-800 dark:text-gray-200">{lastScanResult.payload.department}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase block">Class / Batch</span>
                      <span className="font-bold text-gray-800 dark:text-gray-200">Sem {lastScanResult.payload.semester}-{lastScanResult.payload.section} ({lastScanResult.payload.batch})</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase block">Assigned Seat</span>
                      <span className="font-extrabold text-orange-600 dark:text-orange-400">{lastScanResult.payload.roomNumber} - {lastScanResult.payload.seatNumber}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* RECENT LIVE GATE ATTENDANCE LOGS */}
          <div className="space-y-3 pt-2">
            <h4 className="font-black text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center justify-between">
              <span>Recent Gate Check-ins ({attendanceLogs.length})</span>
              <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> Live Syncing
              </span>
            </h4>

            {attendanceLogs.length === 0 ? (
              <p className="text-xs text-gray-400 italic text-center py-4 bg-gray-50 dark:bg-slate-800/40 rounded-xl">
                No gate attendance scans recorded yet. Scan a candidate card above.
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                {attendanceLogs.slice(0, 10).map((log) => (
                  <div key={log.id} className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 font-bold flex items-center justify-center">
                        <UserCheck className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <p className="font-bold text-gray-900 dark:text-white truncate">{log.studentName}</p>
                        <p className="text-[10px] font-mono text-gray-500">{log.rollNumber} • {log.roomNumber}</p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                        {log.status}
                      </span>
                      <p className="text-[10px] text-gray-400 mt-0.5">{new Date(log.scannedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 dark:bg-slate-850 border-t border-gray-200 dark:border-slate-800 flex justify-between items-center">
          <span className="text-[11px] text-gray-500 font-medium">Gate Security Protocol: Active</span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
          >
            Close Scanner
          </button>
        </div>

      </div>
    </div>
  );
};
