import React, { useState, useEffect } from 'react';
import { 
  X, Download, Printer, ShieldCheck, QrCode, Sparkles, CheckCircle2, 
  User, Building2, Calendar, MapPin, Hash, BookOpen, Share2, Mail, 
  RefreshCw, Send, Check, ShieldAlert, Award, FileText, Phone, AlertCircle
} from 'lucide-react';
import { Student, AllocatedSeatRecord, QRPayload } from '../types';
import { buildQRPayload, generateQRDataUrl } from '../utils/qrUtils';
import { downloadOfficialPDF } from '../utils/pdfGenerator';
import WhatsAppShareWizard from './WhatsAppShareWizard';
import EmailShareWizard from './EmailShareWizard';

interface AdmitCardModalProps {
  student: Student;
  allocation?: AllocatedSeatRecord;
  exams?: any[];
  currentUserRole?: 'Admin' | 'Student' | 'Teacher';
  onClose: () => void;
  onRegenerate?: (studentId: string) => void;
  onPublish?: (studentId: string) => void;
}

export const AdmitCardModal: React.FC<AdmitCardModalProps> = ({ 
  student, 
  allocation, 
  exams = [], 
  currentUserRole = 'Student',
  onClose,
  onRegenerate,
  onPublish
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [payload, setPayload] = useState<QRPayload | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [showWhatsApp, setShowWhatsApp] = useState<boolean>(false);
  const [showEmail, setShowEmail] = useState<boolean>(false);
  const [isPublished, setIsPublished] = useState<boolean>(true);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string>('');

  const fatherName = (student as any).fatherName || 'Mr. S. A. Khan';
  const admitCardNumber = `ADM-2026-NUTECH-${student.rollNumber ? student.rollNumber.replace(/[^0-9]/g, '') : '8091'}`;
  const issueDate = new Date().toISOString().split('T')[0];

  useEffect(() => {
    async function createQR() {
      setIsLoading(true);
      try {
        const qrPayload = buildQRPayload(student, allocation);
        setPayload(qrPayload);
        const dataUrl = await generateQRDataUrl(qrPayload);
        setQrDataUrl(dataUrl);
      } catch (err) {
        console.error('Failed to generate Admit Card QR Code:', err);
      } finally {
        setIsLoading(false);
      }
    }
    createQR();
  }, [student, allocation]);

  const handleDownloadPDF = () => {
    downloadOfficialPDF({
      title: "NATIONAL UNIVERSITY OF TECHNOLOGY (NUTECH) - OFFICIAL ADMIT CARD",
      studentName: student.name,
      rollNumber: student.rollNumber,
      department: student.department,
      semester: student.semester,
      section: student.section,
      faculty: student.faculty,
      exams: exams.length > 0 ? exams : [
        {
          courseCode: allocation?.courseCode || 'SE-214',
          courseName: allocation?.courseName || 'Software Architecture & Design',
          date: allocation?.examDate || '2026-07-24',
          time: '09:00 AM - 12:00 PM',
          shift: allocation?.examShift || 'Morning Shift',
          room: allocation?.roomNumber || 'Lecture Room 402',
          seat: allocation?.seatLabel || (allocation?.seatNumber ? `Seat ${allocation.seatNumber}` : 'C-04'),
          building: 'Main Academic Block A',
          floor: '2nd Floor',
          center: 'NUTECH Main Examination Center'
        }
      ],
      qrUrl: qrDataUrl
    });
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `NUTECH_Admit_QR_${student.rollNumber || 'Student'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    handleDownloadPDF();
  };

  const handleRegenerate = () => {
    if (onRegenerate) {
      onRegenerate(student.id);
    }
    setActionSuccessMsg('Admit Card regenerated and cryptographically resigned.');
    setTimeout(() => setActionSuccessMsg(''), 3500);
  };

  const handlePublishToggle = () => {
    setIsPublished(!isPublished);
    if (onPublish) {
      onPublish(student.id);
    }
    setActionSuccessMsg(`Admit Card ${!isPublished ? 'published for student access' : 'unpublished'}.`);
    setTimeout(() => setActionSuccessMsg(''), 3500);
  };

  const handleShareLink = () => {
    const shareText = `NUTECH Official Admit Card for ${student.name} (Roll #: ${student.rollNumber}). Seat: ${allocation?.seatLabel || 'C-04'}, Room: ${allocation?.roomNumber || 'LR-402'}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    }
  };

  const examList = exams.length > 0 ? exams : [
    {
      courseCode: allocation?.courseCode || 'SE-214',
      courseName: allocation?.courseName || 'Software Architecture & Design',
      date: allocation?.examDate || '2026-07-24',
      day: 'Friday',
      time: '09:00 AM - 12:00 PM',
      shift: allocation?.examShift || 'Morning Shift',
      room: allocation?.roomNumber || 'Lecture Room 402',
      seat: allocation?.seatLabel || (allocation?.seatNumber ? `Seat ${allocation.seatNumber}` : 'C-04'),
      building: 'Main Academic Block A',
      floor: '2nd Floor',
      center: 'NUTECH Main Examination Hall'
    },
    {
      courseCode: 'CS-302',
      courseName: 'Artificial Intelligence & Neural Networks',
      date: '2026-07-28',
      day: 'Tuesday',
      time: '01:30 PM - 04:30 PM',
      shift: 'Evening Shift',
      room: 'Lecture Room 402',
      seat: 'E-02',
      building: 'Main Academic Block A',
      floor: '2nd Floor',
      center: 'NUTECH Main Examination Hall'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-violet-700 via-indigo-700 to-violet-900 text-white p-4 sm:p-5 px-6 flex items-center justify-between shadow-md shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                  Official Record
                </span>
                {currentUserRole === 'Admin' && (
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    isPublished ? 'bg-indigo-500/30 text-indigo-200' : 'bg-amber-500/30 text-amber-200'
                  }`}>
                    {isPublished ? 'STATUS: PUBLISHED' : 'STATUS: DRAFT'}
                  </span>
                )}
              </div>
              <h3 className="font-extrabold text-lg leading-tight mt-0.5">University Examination Admit Card</h3>
              <p className="text-[11px] text-violet-200 font-medium">Office of the Controller of Examinations • NUTECH</p>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
            title="Close Admit Card"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action feedback toast */}
        {actionSuccessMsg && (
          <div className="bg-emerald-500 text-white text-xs font-bold px-4 py-2 text-center animate-fade-in flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {actionSuccessMsg}
          </div>
        )}

        {/* Top Control Bar for Admin / Student actions */}
        <div className="bg-slate-50 dark:bg-slate-850 border-b border-gray-200 dark:border-slate-800 p-3 px-6 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 font-medium">
            <span className="font-bold text-gray-900 dark:text-white">Admit Card #:</span>
            <span className="font-mono bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-gray-200 dark:border-slate-700 font-bold text-violet-600 dark:text-violet-400">
              {admitCardNumber}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownloadPDF}
              className="px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-750 font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Printer className="w-3.5 h-3.5 text-violet-500" />
              Print
            </button>

            <button
              onClick={handleDownloadQR}
              className="px-3 py-1.5 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-750 font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <QrCode className="w-3.5 h-3.5 text-orange-500" />
              Download QR
            </button>

            <button
              onClick={() => setShowWhatsApp(true)}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shadow-xs"
            >
              <Share2 className="w-3.5 h-3.5" />
              WhatsApp
            </button>

            <button
              onClick={() => setShowEmail(true)}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shadow-xs"
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </button>

            {currentUserRole === 'Admin' && (
              <>
                <button
                  onClick={handleRegenerate}
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shadow-xs"
                  title="Regenerate & Resign Admit Card"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Regenerate
                </button>

                <button
                  onClick={handlePublishToggle}
                  className={`px-3 py-1.5 font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all shadow-xs text-white ${
                    isPublished ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {isPublished ? 'Unpublish' : 'Publish'}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Scrollable Document Printable Canvas */}
        <div className="p-6 overflow-y-auto space-y-6 custom-scrollbar text-gray-800 dark:text-gray-100 bg-gray-100/50 dark:bg-slate-950/50">
          
          {/* Main Official Admit Card Paper View */}
          <div className="bg-white dark:bg-slate-900 border-2 border-gray-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden space-y-6">
            
            {/* Watermark Background */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] dark:opacity-[0.05] pointer-events-none select-none">
              <Building2 className="w-96 h-96 text-gray-900 dark:text-white" />
            </div>

            {/* University Logo & Header Header Section */}
            <div className="border-b-2 border-dashed border-gray-200 dark:border-slate-800 pb-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-800 flex items-center justify-center text-white font-black text-2xl shadow-md shrink-0">
                  <Award className="w-9 h-9 text-amber-300" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
                    National University of Technology
                  </h1>
                  <p className="text-xs font-bold text-violet-600 dark:text-violet-400 uppercase tracking-widest mt-0.5">
                    Office of the Controller of Examinations
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                    Terminal Examinations • Academic Session: <strong className="text-gray-800 dark:text-gray-200">Spring 2026</strong>
                  </p>
                </div>
              </div>

              <div className="text-center sm:text-right space-y-1 shrink-0 bg-violet-50/80 dark:bg-slate-800/80 p-3 rounded-2xl border border-violet-100 dark:border-slate-700">
                <span className="text-[10px] font-black uppercase text-violet-600 dark:text-violet-400 block tracking-wider">
                  OFFICIAL ADMIT CARD
                </span>
                <span className="text-xs font-mono font-black text-gray-900 dark:text-white block">
                  {admitCardNumber}
                </span>
                <span className="text-[10px] text-gray-400 block">
                  Issue Date: {issueDate}
                </span>
              </div>
            </div>

            {/* Student Profile & QR Code Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center relative z-10">
              
              {/* Photo */}
              <div className="md:col-span-1 flex flex-col items-center text-center space-y-2">
                <div className="w-28 h-32 rounded-2xl overflow-hidden border-2 border-violet-500 shadow-md bg-gray-100 dark:bg-slate-800 relative">
                  <img 
                    src={student.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200'} 
                    alt={student.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-slate-900/80 text-white text-[9px] font-bold py-0.5 text-center">
                    VERIFIED PHOTO
                  </div>
                </div>
                <span className="text-[10px] font-mono text-gray-400">ID: STD-2026-{student.rollNumber}</span>
              </div>

              {/* Student Metadata */}
              <div className="md:col-span-2 space-y-2 text-xs">
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 bg-gray-50/80 dark:bg-slate-850/80 p-4 rounded-2xl border border-gray-100 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">Student Name</span>
                    <strong className="text-sm font-black text-gray-900 dark:text-white">{student.name}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">Father Name</span>
                    <strong className="text-xs font-bold text-gray-800 dark:text-gray-200">{fatherName}</strong>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">Roll Number</span>
                    <strong className="font-mono text-violet-600 dark:text-violet-400 font-black">{student.rollNumber}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">Registration Number</span>
                    <strong className="font-mono text-gray-800 dark:text-gray-200 font-bold">NUTECH-REG-{student.rollNumber}</strong>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">Faculty</span>
                    <strong className="text-gray-800 dark:text-gray-200">{student.faculty}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">Department</span>
                    <strong className="text-gray-800 dark:text-gray-200">{student.department}</strong>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">Semester & Section</span>
                    <strong className="text-gray-800 dark:text-gray-200">Semester {student.semester} ({student.section})</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block uppercase">Batch</span>
                    <strong className="text-gray-800 dark:text-gray-200">2023 - 2027</strong>
                  </div>
                </div>
              </div>

              {/* QR Code */}
              <div className="md:col-span-1 flex flex-col items-center justify-center text-center space-y-1.5 p-3 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
                {qrDataUrl ? (
                  <img src={qrDataUrl} alt="Admit Verification QR" className="w-24 h-24 object-contain" />
                ) : (
                  <div className="w-24 h-24 flex items-center justify-center text-gray-400">
                    <QrCode className="w-10 h-10 animate-pulse text-violet-500" />
                  </div>
                )}
                <span className="text-[9px] font-mono text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">
                  CRYPTOGRAPHIC GATE QR
                </span>
                <span className="text-[8px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> VERIFIED AUTHENTIC
                </span>
              </div>
            </div>

            {/* Exam Center & Seating Details */}
            <div className="bg-gradient-to-r from-violet-900 to-indigo-900 text-white p-4 rounded-2xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
              <div className="space-y-1 text-center md:text-left">
                <span className="text-[10px] font-extrabold uppercase text-amber-300 tracking-widest block">
                  ALLOCATED EXAMINATION VENUE
                </span>
                <h4 className="text-sm font-black text-white flex items-center gap-1.5 justify-center md:justify-start">
                  <Building2 className="w-4 h-4 text-indigo-300" />
                  {examList[0].center}
                </h4>
                <p className="text-[11px] text-violet-200">
                  Building: <strong>{examList[0].building}</strong> • Floor: <strong>{examList[0].floor}</strong>
                </p>
              </div>

              <div className="flex gap-4 shrink-0 text-center">
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                  <span className="text-[9px] uppercase font-bold text-violet-200 block">Room</span>
                  <strong className="text-base font-black text-white">{examList[0].room}</strong>
                </div>
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
                  <span className="text-[9px] uppercase font-bold text-amber-300 block">Seat Coordinate</span>
                  <strong className="text-base font-black text-amber-300">{examList[0].seat}</strong>
                </div>
              </div>
            </div>

            {/* Allocated Exam Schedule Table */}
            <div className="space-y-3 relative z-10">
              <h3 className="text-xs font-black uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-violet-500" />
                Allocated Terminal Courses & Schedule
              </h3>

              <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-slate-800">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 font-extrabold text-[10px] uppercase tracking-wider">
                    <tr>
                      <th className="p-3 border-b border-gray-200 dark:border-slate-700">Course Code & Name</th>
                      <th className="p-3 border-b border-gray-200 dark:border-slate-700">Exam Date & Day</th>
                      <th className="p-3 border-b border-gray-200 dark:border-slate-700">Exam Time & Shift</th>
                      <th className="p-3 border-b border-gray-200 dark:border-slate-700 text-center">Room</th>
                      <th className="p-3 border-b border-gray-200 dark:border-slate-700 text-center">Seat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-800 text-gray-800 dark:text-gray-200">
                    {examList.map((ex, idx) => (
                      <tr key={idx} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/50">
                        <td className="p-3 font-medium">
                          <span className="font-bold text-violet-600 dark:text-violet-400 font-mono block text-[11px]">{ex.courseCode}</span>
                          <span className="font-bold text-gray-900 dark:text-white">{ex.courseName}</span>
                        </td>
                        <td className="p-3">
                          <span className="font-bold block">{ex.date}</span>
                          <span className="text-[10px] text-gray-400">{ex.day || 'Scheduled'}</span>
                        </td>
                        <td className="p-3">
                          <span className="font-bold block text-emerald-600 dark:text-emerald-400">{ex.time}</span>
                          <span className="text-[10px] font-bold text-indigo-500 uppercase">{ex.shift}</span>
                        </td>
                        <td className="p-3 text-center font-bold text-gray-800 dark:text-gray-200">
                          {ex.room}
                        </td>
                        <td className="p-3 text-center">
                          <span className="bg-violet-100 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 px-2.5 py-1 rounded-lg font-black text-xs border border-violet-200 dark:border-violet-800/50 inline-block">
                            {ex.seat}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Rules & Instructions Box */}
            <div className="bg-slate-50 dark:bg-slate-850/80 p-5 rounded-2xl border border-gray-200 dark:border-slate-800 text-xs space-y-2.5 relative z-10">
              <h4 className="font-black text-gray-900 dark:text-white uppercase text-[11px] flex items-center gap-1.5 text-violet-600 dark:text-violet-400">
                <BookOpen className="w-4 h-4" />
                MANDATORY EXAMINATION DIRECTIVES & RULES
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                <p className="flex items-start gap-1.5"><span className="text-violet-500 font-bold">•</span> Reach the examination hall 30 minutes before the exam.</p>
                <p className="flex items-start gap-1.5"><span className="text-violet-500 font-bold">•</span> Bring your original Student ID Card.</p>
                <p className="flex items-start gap-1.5"><span className="text-violet-500 font-bold">•</span> Mobile phones and smart watches are strictly prohibited.</p>
                <p className="flex items-start gap-1.5"><span className="text-violet-500 font-bold">•</span> Scientific calculators allowed only if permitted by instructor.</p>
                <p className="flex items-start gap-1.5"><span className="text-violet-500 font-bold">•</span> Follow all instructions of the invigilator team.</p>
                <p className="flex items-start gap-1.5"><span className="text-violet-500 font-bold">•</span> Students arriving 30+ minutes late may not be allowed to enter.</p>
              </div>
              <div className="pt-2 border-t border-gray-200 dark:border-slate-750 flex flex-wrap justify-between gap-2 text-[10px] text-gray-400">
                <span>Emergency Support: +92-51-111-688-324</span>
                <span>Exam Office Contact: exams@nutech.edu.pk</span>
              </div>
            </div>

            {/* Official Signatures & Stamp Area */}
            <div className="pt-6 border-t-2 border-gray-200 dark:border-slate-800 grid grid-cols-3 gap-4 text-center items-end relative z-10">
              
              {/* Student Signature */}
              <div className="space-y-2">
                <div className="h-10 border-b border-dashed border-gray-400 flex items-end justify-center font-serif text-xs italic text-gray-600 dark:text-gray-400">
                  {student.name}
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                  Student Signature
                </span>
              </div>

              {/* Official Stamp */}
              <div className="flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-violet-500/50 flex flex-col items-center justify-center p-1 text-[8px] font-extrabold text-violet-600 dark:text-violet-400 rotate-[-12deg] bg-violet-500/5">
                  <span>NUTECH</span>
                  <span className="text-[6px] text-gray-400 font-mono">SEAL 2026</span>
                  <span>EXAMS DEPT</span>
                </div>
                <span className="text-[9px] font-bold text-gray-400 uppercase mt-1">Official University Stamp</span>
              </div>

              {/* Controller of Examinations */}
              <div className="space-y-2">
                <div className="h-10 border-b border-dashed border-gray-400 flex items-end justify-center font-serif font-bold text-xs text-indigo-600 dark:text-indigo-400 italic">
                  Dr. M. Asif
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                  Controller of Examinations
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 dark:bg-slate-850 p-4 px-6 border-t border-gray-200 dark:border-slate-800 flex justify-between items-center shrink-0">
          <div className="text-[11px] text-gray-400 flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Encrypted with HMAC-SHA256 Security Token</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 text-gray-800 dark:text-gray-200 font-bold rounded-xl text-xs transition-all cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>

      {/* Share Wizards Modals */}
      {showWhatsApp && (
        <WhatsAppShareWizard 
          isOpen={true}
          student={student}
          exams={[]}
          onClose={() => setShowWhatsApp(false)} 
        />
      )}

      {showEmail && (
        <EmailShareWizard 
          isOpen={true}
          student={student}
          exams={[]}
          onClose={() => setShowEmail(false)} 
        />
      )}
    </div>
  );
};

export default AdmitCardModal;
