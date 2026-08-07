import React, { useState, useEffect } from 'react';
import { 
  Calendar, QrCode, Download, Bell, FileText, 
  MapPin, UserCheck, ShieldAlert, CheckCircle2, Share2, Mail,
  Sparkles, Clock, XCircle, AlertTriangle, Shield, Eye,
  HelpCircle, CheckSquare, Info, BookOpen, Phone, AlertCircle,
  Filter, Layers, Search, MessageSquare, Send, Printer, User,
  Award, BarChart2, Check, RefreshCw
} from 'lucide-react';
import { Student, Exam } from '../types';
import TiltCard from './TiltCard';
import WhatsAppShareWizard from './WhatsAppShareWizard';
import EmailShareWizard from './EmailShareWizard';
import { QRModal } from './QRModal';
import AdmitCardModal from './AdmitCardModal';
import { buildQRPayload, generateQRDataUrl } from '../utils/qrUtils';
import { downloadOfficialPDF } from '../utils/pdfGenerator';

function AdminSharedPublications({ student }: { student: Student }) {
  const [shares, setShares] = useState<any[]>([]);

  useEffect(() => {
    const loaded = JSON.parse(localStorage.getItem('shared_schedules') || '[]');
    // Filter shares relevant to this student
    const filtered = loaded.filter((s: any) => {
      if (s.recipientType === 'everyone') return true;
      if (s.recipientType === 'faculty' && s.recipientDetail === student.faculty) return true;
      if (s.recipientType === 'department' && s.recipientDetail === student.department) return true;
      if (s.recipientType === 'single' && s.recipientDetail === student.id) return true;
      if (s.recipientType === 'multiple' && Array.isArray(s.recipientDetail) && s.recipientDetail.includes(student.id)) return true;
      return false;
    });
    setShares(filtered);
  }, [student]);

  if (shares.length === 0) {
    return (
      <TiltCard className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs p-6">
        <div className="text-center py-4 text-xs text-gray-400">
          <Shield className="w-8 h-8 mx-auto mb-2 opacity-30 text-gray-400" />
          <span className="block font-bold text-gray-700 dark:text-gray-300">No Admin shared schedules published for your profile yet.</span>
          <span className="text-[10px] block mt-0.5">Please check back later or contact the Registrar.</span>
        </div>
      </TiltCard>
    );
  }

  const handleDownloadCSV = (share: any) => {
    let csvContent = '\uFEFF';
    if (share.type === 'seats') {
      csvContent += 'Student Name,Roll Number,Faculty,Department,Semester,Section,Room Number,Seat Number,Exam Date,Exam Time\n';
      share.data.forEach((s: any) => {
        csvContent += `"${s.studentName}","${s.rollNumber}","${s.faculty}","${s.department}","${s.semester}","${s.section}","${s.roomNumber}","${s.seatNumber}","${s.examDate}","${s.examTime}"\n`;
      });
    } else if (share.type === 'student_timetable') {
      csvContent += 'Student Name,Roll Number,Faculty,Department,Semester,Section,Course Name,Course Code,Exam Date,Start Time,End Time,Room Number,Seat Number\n';
      share.data.forEach((s: any) => {
        csvContent += `"${s.studentName}","${s.rollNumber}","${s.faculty}","${s.department}","${s.semester}","${s.section}","${s.courseName}","${s.courseCode}","${s.examDate}","${s.startTime}","${s.endTime}","${s.roomNumber}","${s.seatNumber}"\n`;
      });
    } else {
      csvContent += 'Teacher Name,Employee ID,Department,Room Number,Exam Date,Start Time,End Time,Assigned Course,Invigilation Status\n';
      share.data.forEach((t: any) => {
        csvContent += `"${t.teacherName}","${t.employeeId}","${t.department}","${t.roomNumber}","${t.examDate}","${t.startTime}","${t.endTime}","${t.assignedCourse}","${t.invigilationStatus}"\n`;
      });
    }
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${share.type}_shared_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPDF = (share: any) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      let rowsHtml = '';
      if (share.type === 'seats') {
        rowsHtml = share.data.map((s: any) => `
          <tr>
            <td><b>${s.studentName}</b></td>
            <td>${s.rollNumber}</td>
            <td>${s.department}</td>
            <td align="center">Sem-${s.semester} (${s.section})</td>
            <td align="center"><b>${s.roomNumber}</b></td>
            <td align="center">${s.seatNumber}</td>
            <td>${s.examDate} (${s.examTime})</td>
          </tr>
        `).join('');
      } else if (share.type === 'student_timetable') {
        rowsHtml = share.data.map((s: any) => `
          <tr>
            <td><b>${s.studentName}</b></td>
            <td>${s.rollNumber}</td>
            <td>${s.courseCode} - ${s.courseName}</td>
            <td align="center">Sem-${s.semester}</td>
            <td align="center"><b>${s.roomNumber}</b></td>
            <td align="center">${s.seatNumber}</td>
            <td>${s.examDate} (${s.startTime} - ${s.endTime})</td>
          </tr>
        `).join('');
      } else {
        rowsHtml = share.data.map((t: any) => `
          <tr>
            <td><b>${t.teacherName}</b></td>
            <td>${t.employeeId}</td>
            <td>${t.department}</td>
            <td align="center"><b>${t.roomNumber}</b></td>
            <td>${t.assignedCourse}</td>
            <td>${t.examDate} (${t.startTime} - ${t.endTime})</td>
            <td align="center">${t.invigilationStatus}</td>
          </tr>
        `).join('');
      }

      printWindow.document.write(`
        <html>
          <head>
            <title>${share.title}</title>
            <style>
              body { font-family: system-ui, sans-serif; padding: 30px; color: #000000; }
              .header { text-align: center; border-bottom: 3px double #000000; padding-bottom: 15px; margin-bottom: 25px; }
              .header h1 { color: #000000; font-weight: 900; margin: 0 0 5px 0; }
              table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 11px; }
              th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; color: #000000; }
              th { background-color: #f1f5f9; font-weight: bold; color: #000000; }
              tr:nth-child(even) { background-color: #f8fafc; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>NATIONAL UNIVERSITY OF TECHNOLOGY (NUTECH) - OFFICIAL RELEASE</h1>
              <h2>${share.title}</h2>
              <p>Published: ${new Date(share.timestamp).toLocaleString()}</p>
            </div>
            <table>
              <thead>
                <tr>
                  ${share.type === 'seats' ? `
                    <th>Candidate Name</th>
                    <th>Roll Number</th>
                    <th>Department</th>
                    <th>Class</th>
                    <th>Room</th>
                    <th>Seat Coordinate</th>
                    <th>Exam Session</th>
                  ` : share.type === 'student_timetable' ? `
                    <th>Candidate Name</th>
                    <th>Roll Number</th>
                    <th>Course</th>
                    <th>Semester</th>
                    <th>Room</th>
                    <th>Seat</th>
                    <th>Schedule Details</th>
                  ` : `
                    <th>Proctor Name</th>
                    <th>Employee ID</th>
                    <th>Department</th>
                    <th>Allocated Room</th>
                    <th>Assigned Course</th>
                    <th>Exam Session</th>
                    <th>Duty Status</th>
                  `}
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
            <script>window.print();</script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <TiltCard className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs p-6 space-y-4">
      <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-slate-800">
        <div>
          <h2 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-violet-500" />
            Official Released Arrangements (By Admin)
          </h2>
          <p className="text-[11px] text-gray-400 mt-0.5">Schedules officially shared by the Registrar Division for your academic profile.</p>
        </div>
      </div>
      
      <div className="space-y-3">
        {shares.map((share: any) => (
          <div key={share.id} className="p-4 bg-gray-50/50 dark:bg-slate-850/40 border border-gray-100 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-xs font-bold text-gray-800 dark:text-white block">{share.title}</span>
              <span className="text-[10px] text-gray-400 block mt-1">
                Published: {new Date(share.timestamp).toLocaleString()} • Channel: {share.channel?.toUpperCase()}
              </span>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => handleDownloadPDF(share)}
                className="px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-[10px] font-bold cursor-pointer flex items-center gap-1 shadow-sm"
              >
                <Download className="w-3 h-3" /> PDF
              </button>
              <button
                onClick={() => handleDownloadCSV(share)}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold cursor-pointer flex items-center gap-1 shadow-sm"
              >
                <Download className="w-3 h-3" /> Excel
              </button>
            </div>
          </div>
        ))}
      </div>
    </TiltCard>
  );
}

interface StudentPortalProps {
  currentStudentEmail: string;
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

export default function StudentPortal({ 
  currentStudentEmail, 
  students, 
  exams,
  activeSystemAlert,
  onSetSystemAlert
}: StudentPortalProps) {
  // Let's resolve the student based on email or default to first
  const activeStudent = students.find(s => s.email === currentStudentEmail) || students[0];
  
  // Navigation Sub-Tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'calendar' | 'downloads' | 'instructions' | 'support'>('overview');

  const [showShareWizard, setShowShareWizard] = useState(false);
  const [showEmailWizard, setShowEmailWizard] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showAdmitCardModal, setShowAdmitCardModal] = useState(false);
  const [portalQrUrl, setPortalQrUrl] = useState<string>('');
  
  // Local testing preset state for quick review in the iframe
  const [localScenario, setLocalScenario] = useState<'tomorrow' | 'room' | 'updated' | 'cancelled' | null>(null);

  // Live Exam Countdown State
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 12, hours: 5, minutes: 18, seconds: 42
  });

  // Calendar State
  const [calendarFilter, setCalendarFilter] = useState<'all' | 'today' | 'upcoming' | 'completed' | 'morning' | 'evening'>('all');
  const [selectedExamModal, setSelectedExamModal] = useState<any | null>(null);

  // Notifications state
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Your admit card is generated. Please verify the photo register.', date: 'Today, 08:30 AM', read: false, category: 'Admit Card' },
    { id: 2, message: 'Smart Seat Allocation completed for July Terminal Sessions. Seat C-04 assigned in LR-402.', date: 'Yesterday', read: false, category: 'Seat Allocation' },
    { id: 3, message: 'Exam Timetable published by Office of Controller of Examinations.', date: '3 days ago', read: true, category: 'Timetable' },
    { id: 4, message: 'Attendance register updated for mid-term lab assessments (95.2%).', date: '5 days ago', read: true, category: 'Attendance' }
  ]);

  // Support Tickets State
  const [tickets, setTickets] = useState<any[]>([
    {
      id: 'TKT-2026-8091',
      category: 'Seat Allocation Issue',
      subject: 'Request for front row seating due to vision preference',
      date: '2026-07-18',
      status: 'RESOLVED',
      response: 'Seat re-allocated to Row C (C-04) in Lecture Room 402.'
    }
  ]);
  const [ticketCategory, setTicketCategory] = useState('Seat Allocation Issue');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSubmittedMsg, setTicketSubmittedMsg] = useState(false);

  useEffect(() => {
    async function loadQR() {
      if (activeStudent) {
        const payload = buildQRPayload(activeStudent);
        const url = await generateQRDataUrl(payload);
        setPortalQrUrl(url);
      }
    }
    loadQR();
  }, [activeStudent]);

  // Live countdown timer calculation
  useEffect(() => {
    const targetDate = new Date('2026-07-24T09:00:00').getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const mockSchedule = [
    {
      id: 'EX-101',
      courseCode: 'SE-214',
      courseName: 'Software Architecture & Design',
      date: '2026-07-24',
      time: '09:00 AM - 12:00 PM',
      shift: 'Morning Shift',
      room: 'Lecture Room 402',
      seat: 'C-04',
      invigilator: 'Dr. Muhammad Asif',
      status: 'upcoming'
    },
    {
      id: 'EX-102',
      courseCode: 'CS-302',
      courseName: 'Artificial Intelligence & Neural Networks',
      date: '2026-07-28',
      time: '01:30 PM - 04:30 PM',
      shift: 'Evening Shift',
      room: 'Lecture Room 402',
      seat: 'E-02',
      invigilator: 'Prof. Maryam Khan',
      status: 'upcoming'
    },
    {
      id: 'EX-100',
      courseCode: 'SE-210',
      courseName: 'Database Management Systems',
      date: '2026-07-15',
      time: '09:00 AM - 12:00 PM',
      shift: 'Morning Shift',
      room: 'Hall 101',
      seat: 'B-12',
      invigilator: 'Dr. Usman Ghani',
      status: 'completed'
    }
  ];

  const currentScenario = activeSystemAlert?.type || localScenario;

  const getDynamicSchedule = () => {
    let baseSchedule = mockSchedule.map(s => ({ ...s }));
    if (currentScenario === 'tomorrow') {
      baseSchedule[0].date = '2026-07-24';
    } else if (currentScenario === 'room') {
      baseSchedule[0].room = 'Lecture Room 402 (Advanced Seating Layout - Revised)';
    } else if (currentScenario === 'updated') {
      baseSchedule[0].time = '09:30 AM - 12:30 PM (REVISED)';
      baseSchedule[1].time = '02:00 PM - 05:00 PM (REVISED)';
    }
    return baseSchedule;
  };

  const dynamicSchedule = getDynamicSchedule();

  const handleMarkAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;

    const newTkt = {
      id: `TKT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      category: ticketCategory,
      subject: ticketSubject,
      date: new Date().toISOString().split('T')[0],
      status: 'UNDER_REVIEW',
      response: 'Ticket logged successfully. Examination Support Cell will review within 24 hours.'
    };

    setTickets([newTkt, ...tickets]);
    setTicketSubject('');
    setTicketMessage('');
    setTicketSubmittedMsg(true);
    setTimeout(() => setTicketSubmittedMsg(false), 4000);
  };

  const handleDownloadAllBundle = () => {
    downloadOfficialPDF({
      studentName: activeStudent.name,
      rollNumber: activeStudent.rollNumber,
      department: activeStudent.department,
      semester: activeStudent.semester,
      section: activeStudent.section,
      faculty: activeStudent.faculty,
      exams: dynamicSchedule
    });
  };

  // Calendar filtering
  const filteredCalendarExams = dynamicSchedule.filter(exam => {
    if (calendarFilter === 'today') return exam.date === '2026-07-24';
    if (calendarFilter === 'upcoming') return exam.status === 'upcoming';
    if (calendarFilter === 'completed') return exam.status === 'completed';
    if (calendarFilter === 'morning') return exam.shift === 'Morning Shift';
    if (calendarFilter === 'evening') return exam.shift === 'Evening Shift';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-10">
      
      {/* Alert Scenario Tester widget */}
      <div className="bg-slate-50 dark:bg-slate-900 border border-gray-200/60 dark:border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
        <div className="space-y-1.5">
          <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5 text-sm">
            <Sparkles className="w-4 h-4 text-violet-500 animate-pulse" />
            Simulate Academic Alert Scenarios
          </h4>
          <p className="text-gray-500 dark:text-gray-400">Interact with the preset scenarios to review how the student hub instantly responds to critical administrative announcements.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setLocalScenario('tomorrow')}
            className={`px-3 py-2 font-bold rounded-xl border transition-all cursor-pointer ${
              currentScenario === 'tomorrow'
                ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/10'
                : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-amber-600 dark:text-amber-400 hover:bg-gray-50 dark:hover:bg-slate-750'
            }`}
          >
            Exam Tomorrow
          </button>
          <button
            onClick={() => setLocalScenario('room')}
            className={`px-3 py-2 font-bold rounded-xl border transition-all cursor-pointer ${
              currentScenario === 'room'
                ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-500/10'
                : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-400 hover:bg-gray-50 dark:hover:bg-slate-750'
            }`}
          >
            Room Changed
          </button>
          <button
            onClick={() => setLocalScenario('updated')}
            className={`px-3 py-2 font-bold rounded-xl border transition-all cursor-pointer ${
              currentScenario === 'updated'
                ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/10'
                : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 hover:bg-gray-50 dark:hover:bg-slate-750'
            }`}
          >
            Schedule Updated
          </button>
          <button
            onClick={() => setLocalScenario('cancelled')}
            className={`px-3 py-2 font-bold rounded-xl border transition-all cursor-pointer ${
              currentScenario === 'cancelled'
                ? 'bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-500/10'
                : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-gray-50 dark:hover:bg-slate-750'
            }`}
          >
            Exam Cancelled
          </button>
          {localScenario && (
            <button
              onClick={() => setLocalScenario(null)}
              className="px-3 py-2 bg-gray-150 dark:bg-slate-800 text-gray-500 dark:text-gray-450 hover:bg-gray-200 dark:hover:bg-slate-700 font-bold rounded-xl border border-transparent cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Dynamic Scenario Alert Banner */}
      {currentScenario && (
        <div className={`p-5 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs ${
          currentScenario === 'tomorrow'
            ? 'bg-amber-500/5 border-amber-500/20 text-amber-900 dark:text-amber-200'
            : currentScenario === 'room'
            ? 'bg-violet-500/5 border-violet-500/20 text-violet-900 dark:text-violet-200'
            : currentScenario === 'updated'
            ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-900 dark:text-emerald-200'
            : 'bg-rose-500/5 border-rose-500/20 text-rose-900 dark:text-rose-200'
        }`}>
          <div className="flex items-start gap-3.5">
            <div className={`p-2.5 rounded-xl ${
              currentScenario === 'tomorrow'
                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                : currentScenario === 'room'
                ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                : currentScenario === 'updated'
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
            }`}>
              {currentScenario === 'tomorrow' && <Clock className="w-5 h-5 animate-pulse" />}
              {currentScenario === 'room' && <MapPin className="w-5 h-5 animate-bounce" />}
              {currentScenario === 'updated' && <Sparkles className="w-5 h-5" />}
              {currentScenario === 'cancelled' && <XCircle className="w-5 h-5 animate-spin-slow" />}
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm flex items-center gap-2">
                {currentScenario === 'tomorrow' && '⚠️ Exam Scheduled for Tomorrow'}
                {currentScenario === 'room' && '📍 Room Assignment Revised'}
                {currentScenario === 'updated' && '📅 Exam Timetable Revised'}
                {currentScenario === 'cancelled' && '🛑 Exam Postponed / Cancelled'}
                {activeSystemAlert?.type === currentScenario && (
                  <span className="bg-rose-600 text-white font-mono text-[9px] uppercase px-1.5 py-0.5 rounded-md font-extrabold tracking-widest animate-pulse">Official Broadcast</span>
                )}
              </h4>
              <p className="text-xs opacity-90 leading-relaxed font-medium">
                {currentScenario === 'tomorrow' && `Your exam for ${mockSchedule[0].courseName} (${mockSchedule[0].courseCode}) is scheduled for tomorrow. Please be seated at your coordinate ${mockSchedule[0].seat} by 08:45 AM.`}
                {currentScenario === 'room' && 'Attention! The physical seating plan coordinates for tomorrow have been updated to ensure compliance. Please re-download your official ticket below.'}
                {currentScenario === 'updated' && 'The master terminal calendar has been updated to prevent course code overlaps. Daily slot timings have been adjusted accordingly.'}
                {currentScenario === 'cancelled' && `Attention: The scheduled exam for ${mockSchedule[0].courseName} (${mockSchedule[0].courseCode}) has been postponed by the board. Please do not attend.`}
              </p>
            </div>
          </div>
          <div className="flex gap-2 self-end md:self-center">
            {currentScenario !== 'cancelled' && (
              <button 
                onClick={() => setShowEmailWizard(true)}
                className="px-3.5 py-1.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl text-xs transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                Get Seating PDF
              </button>
            )}
            <button
              onClick={() => {
                setLocalScenario(null);
                if (onSetSystemAlert && activeSystemAlert?.type === currentScenario) {
                  onSetSystemAlert(null);
                }
              }}
              className="px-3 py-1.5 bg-gray-200/50 hover:bg-gray-250/70 dark:bg-slate-800 dark:hover:bg-slate-750 text-gray-700 dark:text-gray-300 font-bold rounded-xl text-xs cursor-pointer transition-all whitespace-nowrap"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Upper greetings & Profile Header */}
      <div className="bg-gradient-to-tr from-violet-600 via-violet-700 to-indigo-800 text-white rounded-2xl p-6 md:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/10 border-2 border-white/20 overflow-hidden shrink-0 shadow-lg flex items-center justify-center text-xl font-bold">
              {activeStudent.avatarUrl ? (
                <img src={activeStudent.avatarUrl} alt={activeStudent.name} className="w-full h-full object-cover" />
              ) : (
                <User className="w-8 h-8 text-white/80" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-white/20 px-2.5 py-0.5 rounded-full text-white">
                  Student Academic Portal
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-widest bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                  Verified Candidate
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mt-1">{activeStudent.name}</h1>
              <p className="text-xs md:text-sm text-violet-100 mt-1 font-medium flex items-center gap-2 flex-wrap">
                <span>Roll: <strong>{activeStudent.rollNumber}</strong></span>
                <span>•</span>
                <span>Reg: <strong>NUTECH-REG-{activeStudent.rollNumber}</strong></span>
                <span>•</span>
                <span>Sem-{activeStudent.semester} ({activeStudent.section})</span>
              </p>
            </div>
          </div>

          {/* Quick Profile Meta info */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-3.5 text-xs space-y-1 self-stretch md:self-auto min-w-[220px]">
            <div className="flex justify-between text-violet-100">
              <span>Faculty:</span>
              <strong className="text-white">{activeStudent.faculty}</strong>
            </div>
            <div className="flex justify-between text-violet-100">
              <span>Department:</span>
              <strong className="text-white">{activeStudent.department}</strong>
            </div>
            <div className="flex justify-between text-violet-100">
              <span>Academic Session:</span>
              <strong className="text-white">Spring 2026</strong>
            </div>
            <div className="flex justify-between text-violet-100">
              <span>Batch:</span>
              <strong className="text-white">2023 - 2027</strong>
            </div>
          </div>
        </div>
        {/* Decorative background vectors */}
        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/5 skew-x-12 pointer-events-none" />
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex border-b border-gray-200 dark:border-slate-800 overflow-x-auto gap-2 pb-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'overview'
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/15'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <BarChart2 className="w-4 h-4" />
          Dashboard Overview
        </button>
        <button
          onClick={() => setActiveTab('calendar')}
          className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'calendar'
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/15'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <Calendar className="w-4 h-4" />
          Exam Calendar
        </button>
        <button
          onClick={() => setActiveTab('downloads')}
          className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'downloads'
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/15'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <Download className="w-4 h-4" />
          Download Center
        </button>
        <button
          onClick={() => setActiveTab('instructions')}
          className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'instructions'
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/15'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Exam Conduct & Rules
        </button>
        <button
          onClick={() => setActiveTab('support')}
          className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'support'
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/15'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          Help & Support Cell
        </button>
      </div>

      {/* ================= TAB 1: OVERVIEW ================= */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Dashboard Statistics & Profile Completion Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            <TiltCard className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-4 rounded-xl shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">Upcoming Exams</span>
              <div className="flex items-center justify-between mt-2">
                <span className="text-2xl font-black text-violet-600 dark:text-violet-400">2</span>
                <Calendar className="w-5 h-5 text-violet-500/40" />
              </div>
            </TiltCard>

            <TiltCard className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-4 rounded-xl shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">Today's Exams</span>
              <div className="flex items-center justify-between mt-2">
                <span className="text-2xl font-black text-amber-500">1</span>
                <Clock className="w-5 h-5 text-amber-500/40" />
              </div>
            </TiltCard>

            <TiltCard className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-4 rounded-xl shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">Completed</span>
              <div className="flex items-center justify-between mt-2">
                <span className="text-2xl font-black text-emerald-500">4</span>
                <CheckCircle2 className="w-5 h-5 text-emerald-500/40" />
              </div>
            </TiltCard>

            <TiltCard className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-4 rounded-xl shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">Seat Assigned</span>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xl font-black text-indigo-600 dark:text-indigo-400">C-04</span>
                <MapPin className="w-5 h-5 text-indigo-500/40" />
              </div>
            </TiltCard>

            <TiltCard className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-4 rounded-xl shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">Attendance Rate</span>
              <div className="flex items-center justify-between mt-2">
                <span className="text-2xl font-black text-teal-600 dark:text-teal-400">95.2%</span>
                <Award className="w-5 h-5 text-teal-500/40" />
              </div>
            </TiltCard>

            <TiltCard className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-4 rounded-xl shadow-xs">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">Unread Alerts</span>
              <div className="flex items-center justify-between mt-2">
                <span className="text-2xl font-black text-rose-500">{unreadCount}</span>
                <Bell className="w-5 h-5 text-rose-500/40" />
              </div>
            </TiltCard>
          </div>

          {/* REAL-TIME EXAM COUNTDOWN CARD */}
          <TiltCard className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 border border-indigo-900/40 shadow-lg relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <span className="bg-indigo-500/20 text-indigo-300 font-extrabold uppercase text-[10px] tracking-widest px-3 py-1 rounded-full border border-indigo-400/30">
                  NEXT EXAMINATION LIVE COUNTDOWN
                </span>
                <h2 className="text-xl md:text-2xl font-black text-white">
                  Software Architecture & Design (SE-214)
                </h2>
                <p className="text-xs text-indigo-200 flex items-center justify-center md:justify-start gap-3">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-indigo-400" /> Lecture Room 402</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 font-bold text-amber-300"><UserCheck className="w-3.5 h-3.5" /> Seat: C-04</span>
                  <span>•</span>
                  <span>09:00 AM Shift</span>
                </p>
              </div>

              {/* Ticker Box */}
              <div className="grid grid-cols-4 gap-2.5 text-center shrink-0">
                <div className="bg-white/10 border border-white/15 backdrop-blur-md rounded-xl p-3 min-w-[65px]">
                  <span className="text-2xl font-black text-white block">{String(timeLeft.days).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase font-bold text-indigo-200 tracking-wider">Days</span>
                </div>
                <div className="bg-white/10 border border-white/15 backdrop-blur-md rounded-xl p-3 min-w-[65px]">
                  <span className="text-2xl font-black text-white block">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase font-bold text-indigo-200 tracking-wider">Hours</span>
                </div>
                <div className="bg-white/10 border border-white/15 backdrop-blur-md rounded-xl p-3 min-w-[65px]">
                  <span className="text-2xl font-black text-amber-300 block">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase font-bold text-indigo-200 tracking-wider">Mins</span>
                </div>
                <div className="bg-white/10 border border-white/15 backdrop-blur-md rounded-xl p-3 min-w-[65px]">
                  <span className="text-2xl font-black text-emerald-400 block animate-pulse">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[9px] uppercase font-bold text-indigo-200 tracking-wider">Secs</span>
                </div>
              </div>
            </div>
          </TiltCard>

          {/* Profile Completion Indicator */}
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-sm shrink-0 border border-emerald-500/20">
                92%
              </div>
              <div className="space-y-1 flex-1">
                <h4 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">Student Academic Profile Verification</h4>
                <div className="w-full bg-gray-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: '92%' }} />
                </div>
                <p className="text-[10px] text-gray-400">All required documents & biometric QR payload verified by Registrar Office.</p>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('downloads')}
              className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40 hover:bg-emerald-100 font-bold text-xs rounded-xl cursor-pointer whitespace-nowrap shadow-xs"
            >
              Verify Downloads
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Schedule & Seating Placement */}
            <div className="lg:col-span-2 space-y-5">
              <AdminSharedPublications student={activeStudent} />
              
              <TiltCard className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-gray-100 dark:border-slate-800/80">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">Your Allocated Exam Schedule</h2>
                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => setShowEmailWizard(true)}
                      className="px-3.5 py-1.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all shadow-md shadow-violet-600/10"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Email Schedule
                    </button>
                    <button 
                      onClick={() => setShowShareWizard(true)}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all shadow-md shadow-emerald-600/10"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      WhatsApp Share
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {dynamicSchedule.map((session, i) => {
                    const isCancelled = currentScenario === 'cancelled' && i === 0;
                    const isRoomChanged = currentScenario === 'room' && i === 0;
                    const isTomorrow = currentScenario === 'tomorrow' && i === 0;
                    
                    return (
                      <div 
                        key={i}
                        className={`flex flex-col sm:flex-row justify-between gap-4 p-5 rounded-xl border transition-all duration-350 ${
                          isCancelled 
                            ? 'bg-rose-500/[0.03] dark:bg-rose-950/[0.03] border-rose-200 dark:border-rose-900/30 opacity-75' 
                            : isRoomChanged
                            ? 'bg-indigo-500/[0.03] dark:bg-indigo-950/[0.03] border-indigo-200 dark:border-indigo-900/30 shadow-sm'
                            : isTomorrow
                            ? 'bg-amber-500/[0.03] dark:bg-amber-950/[0.03] border-amber-200 dark:border-amber-900/30'
                            : 'bg-gray-50/50 dark:bg-slate-800/40 border-gray-100 dark:border-slate-800'
                        }`}
                      >
                        <div className="space-y-2.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                              isCancelled
                                ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                                : isRoomChanged
                                ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                                : isTomorrow
                                ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                                : 'bg-violet-100 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300'
                            }`}>
                              {session.courseCode}
                            </span>
                            {isCancelled && (
                              <span className="bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider animate-pulse">
                                Postponed / Cancelled
                              </span>
                            )}
                            {isRoomChanged && (
                              <span className="bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">
                                Room Revised
                              </span>
                            )}
                            {isTomorrow && (
                              <span className="bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">
                                Scheduled Tomorrow
                              </span>
                            )}
                            <h3 className={`text-sm font-bold text-gray-900 dark:text-white ${isCancelled ? 'line-through text-gray-400' : ''}`}>{session.courseName}</h3>
                          </div>

                          <div className={`grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-gray-500 dark:text-gray-400 pt-1 ${isCancelled ? 'opacity-60' : ''}`}>
                            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-violet-500" /> {session.date}</span>
                            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-violet-500" /> {session.room}</span>
                            <span className="flex items-center gap-1.5 font-bold text-violet-600 dark:text-violet-400"><UserCheck className="w-3.5 h-3.5" /> Seat: {session.seat}</span>
                            <span className="text-[10px] text-gray-400">Invigilator: {session.invigilator}</span>
                          </div>
                        </div>

                        <div className="flex sm:flex-col justify-end items-end gap-2 self-start sm:self-center">
                          {isCancelled ? (
                            <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-bold text-xs bg-rose-500/10 px-3 py-2 rounded-xl border border-rose-200/20">
                              <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
                              <span>Notice Sent</span>
                            </div>
                          ) : (
                            <>
                              <button 
                                onClick={() => setShowAdmitCardModal(true)}
                                className="px-3 py-1.5 bg-violet-600 hover:bg-violet-700 font-bold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer transition-all shadow-sm text-white"
                              >
                                <FileText className="w-3.5 h-3.5 text-white" />
                                Official Admit Card
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TiltCard>
            </div>

            {/* Credentials & Barcodes Column */}
            <div className="space-y-6">
              <TiltCard className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs p-6 text-center animate-fade-in">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Admit Verification Barcode</h3>

                <div 
                  onClick={() => setShowQRModal(true)}
                  className="bg-gray-50 dark:bg-slate-850 p-4 rounded-xl flex justify-center border border-gray-100 dark:border-slate-800 cursor-pointer hover:border-orange-500 transition-all group"
                  title="Click to expand official QR Admit Card"
                >
                  {portalQrUrl ? (
                    <img 
                      src={portalQrUrl} 
                      alt="Student Admit QR" 
                      className="w-32 h-32 object-contain rounded group-hover:scale-105 transition-transform" 
                    />
                  ) : (
                    <div className="w-32 h-32 flex items-center justify-center text-gray-400">
                      <QrCode className="w-12 h-12 animate-pulse text-orange-500" />
                    </div>
                  )}
                </div>

                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-mono tracking-wider break-all bg-gray-50 dark:bg-slate-850 p-2 rounded-lg mt-3 border border-gray-100 dark:border-slate-800">
                  Reg: NUTECH-REG-{activeStudent.rollNumber}
                </p>

                <button 
                  type="button"
                  onClick={() => setShowQRModal(true)}
                  className="mt-4 w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  View & Download Admit Card QR
                </button>
              </TiltCard>

              {/* Notifications Inbox Panel */}
              <TiltCard className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs p-6">
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-100 dark:border-slate-800">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-violet-500" />
                    Inbox Notifications
                  </h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={handleMarkAllAsRead}
                      className="text-[10px] text-violet-600 dark:text-violet-400 font-bold hover:underline cursor-pointer"
                    >
                      Mark All Read
                    </button>
                  )}
                </div>

                <div className="space-y-3.5">
                  {notifications.map((n) => (
                    <div 
                      key={n.id} 
                      onClick={() => handleMarkAsRead(n.id)}
                      className={`text-xs leading-relaxed p-2.5 rounded-xl border transition-all cursor-pointer ${
                        !n.read 
                          ? 'bg-violet-500/5 dark:bg-violet-950/20 border-violet-200 dark:border-violet-800/40' 
                          : 'bg-gray-50/50 dark:bg-slate-850/40 border-transparent opacity-80'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-400">{n.category}</span>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-violet-600 animate-pulse" />}
                      </div>
                      <p className="text-gray-800 dark:text-gray-200 font-semibold text-xs">{n.message}</p>
                      <span className="text-[9px] font-bold text-gray-400 block mt-1.5 uppercase tracking-wider">{n.date}</span>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </div>

          </div>
        </div>
      )}

      {/* ================= TAB 2: EXAM CALENDAR ================= */}
      {activeTab === 'calendar' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-violet-500" />
                  Terminal Examination Calendar
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Filter by date, shift, or completion status to inspect course details and allocated invigilators.</p>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-2 text-xs">
                {(['all', 'today', 'upcoming', 'completed', 'morning', 'evening'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setCalendarFilter(f)}
                    className={`px-3 py-1.5 font-bold rounded-xl border transition-all cursor-pointer capitalize ${
                      calendarFilter === f
                        ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                        : 'bg-gray-50 dark:bg-slate-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:bg-gray-100'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Calendar Grid List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCalendarExams.map(ex => (
                <div 
                  key={ex.id}
                  onClick={() => setSelectedExamModal(ex)}
                  className="p-5 bg-gray-50/60 dark:bg-slate-850/50 border border-gray-200/80 dark:border-slate-800 rounded-2xl hover:border-violet-500 dark:hover:border-violet-500 cursor-pointer transition-all group space-y-3 shadow-xs hover:shadow-md"
                >
                  <div className="flex justify-between items-start">
                    <span className="font-extrabold text-xs bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300 px-2.5 py-1 rounded-lg">
                      {ex.courseCode}
                    </span>
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      ex.status === 'upcoming' 
                        ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20' 
                        : 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                    }`}>
                      {ex.status}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-gray-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    {ex.courseName}
                  </h3>

                  <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400 pt-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-violet-500" />
                      <span>{ex.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-violet-500" />
                      <span>{ex.time} ({ex.shift})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-violet-500" />
                      <span>{ex.room}</span>
                    </div>
                    <div className="flex items-center gap-2 font-bold text-violet-600 dark:text-violet-400">
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Seat: {ex.seat}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-200/60 dark:border-slate-800 text-[10px] text-gray-400 flex justify-between items-center">
                    <span>Proctor: {ex.invigilator}</span>
                    <span className="font-bold text-violet-600 dark:text-violet-400 group-hover:underline">View Details →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Exam Details Modal */}
      {selectedExamModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-scale-in">
            <div className="flex justify-between items-start pb-3 border-b border-gray-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-extrabold uppercase text-violet-600 dark:text-violet-400 tracking-wider">Examination Slot Record</span>
                <h3 className="text-lg font-black text-gray-900 dark:text-white">{selectedExamModal.courseName}</h3>
              </div>
              <button 
                onClick={() => setSelectedExamModal(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-gray-700 dark:text-gray-300">
              <div className="p-3 bg-gray-50 dark:bg-slate-850 rounded-xl space-y-1.5 border border-gray-100 dark:border-slate-800">
                <div className="flex justify-between">
                  <span className="text-gray-400">Course Code:</span>
                  <strong>{selectedExamModal.courseCode}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Date:</span>
                  <strong>{selectedExamModal.date}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Time & Shift:</span>
                  <strong>{selectedExamModal.time} ({selectedExamModal.shift})</strong>
                </div>
              </div>

              <div className="p-3 bg-violet-50/50 dark:bg-violet-950/20 rounded-xl space-y-1.5 border border-violet-100 dark:border-violet-900/30">
                <div className="flex justify-between">
                  <span className="text-gray-500">Allocated Venue:</span>
                  <strong className="text-violet-700 dark:text-violet-300">{selectedExamModal.room}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Seat Coordinate:</span>
                  <strong className="text-violet-700 dark:text-violet-300 font-mono text-sm">{selectedExamModal.seat}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Assigned Invigilator:</span>
                  <strong>{selectedExamModal.invigilator}</strong>
                </div>
              </div>
            </div>

            <div className="pt-2 flex gap-2 justify-end">
              <button
                onClick={() => {
                  downloadOfficialPDF({
                    studentName: activeStudent.name,
                    rollNumber: activeStudent.rollNumber,
                    department: activeStudent.department,
                    semester: activeStudent.semester,
                    section: activeStudent.section,
                    faculty: activeStudent.faculty,
                    exams: [selectedExamModal]
                  });
                  setSelectedExamModal(null);
                }}
                className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Download Admit Slip
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3: DOWNLOAD CENTER ================= */}
      {activeTab === 'downloads' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Download className="w-5 h-5 text-violet-500" />
                  Official Student Credentials Download Center
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Download officially signed PDF credentials, seat slips, timetables, and QR verification barcodes.</p>
              </div>

              <button 
                onClick={handleDownloadAllBundle}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl flex items-center gap-2 shadow-md cursor-pointer transition-all"
              >
                <Download className="w-4 h-4" />
                Download Complete Credentials Bundle
              </button>
            </div>

            {/* Document grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 bg-gray-50/70 dark:bg-slate-850/50 border border-gray-200/80 dark:border-slate-800 rounded-2xl flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                    <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Official Examination Admit Card</h3>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Cryptographically signed credential with candidate photo, roll number, and venue barcode.</p>
                  <span className="inline-block text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">VERIFIED • READY FOR PRINT</span>
                </div>
                <button 
                  onClick={() => setShowAdmitCardModal(true)}
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl text-xs cursor-pointer shrink-0 shadow-sm flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  View & Download Admit Card
                </button>
              </div>

              <div className="p-5 bg-gray-50/70 dark:bg-slate-850/50 border border-gray-200/80 dark:border-slate-800 rounded-2xl flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                    <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Personal Student Timetable</h3>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Comprehensive course schedule detailing dates, morning/evening shifts, and invigilator rosters.</p>
                  <span className="inline-block text-[10px] font-bold text-violet-600 bg-violet-50 dark:bg-violet-950/40 px-2 py-0.5 rounded">PDF & SPREADSHEET</span>
                </div>
                <button 
                  onClick={() => downloadOfficialPDF({
                    title: "NUTECH STUDENT MASTER TIMETABLE",
                    studentName: activeStudent.name,
                    rollNumber: activeStudent.rollNumber,
                    department: activeStudent.department,
                    semester: activeStudent.semester,
                    section: activeStudent.section,
                    faculty: activeStudent.faculty,
                    exams: dynamicSchedule
                  })}
                  className="px-3 py-2 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl text-xs cursor-pointer shrink-0"
                >
                  Download PDF
                </button>
              </div>

              <div className="p-5 bg-gray-50/70 dark:bg-slate-850/50 border border-gray-200/80 dark:border-slate-800 rounded-2xl flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                    <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Allocated Seat Placement Slip</h3>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Physical hall coordinate slip specifying room number, floor, building block, and seat ID.</p>
                  <span className="inline-block text-[10px] font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded">HALL VERIFIED</span>
                </div>
                <button 
                  onClick={() => downloadOfficialPDF({
                    title: "NUTECH SEAT ALLOCATION SLIP",
                    studentName: activeStudent.name,
                    rollNumber: activeStudent.rollNumber,
                    department: activeStudent.department,
                    semester: activeStudent.semester,
                    section: activeStudent.section,
                    faculty: activeStudent.faculty,
                    exams: dynamicSchedule
                  })}
                  className="px-3 py-2 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl text-xs cursor-pointer shrink-0"
                >
                  Download Slip
                </button>
              </div>

              <div className="p-5 bg-gray-50/70 dark:bg-slate-850/50 border border-gray-200/80 dark:border-slate-800 rounded-2xl flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-orange-500" />
                    <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Gate Verification QR Barcode</h3>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">High-resolution QR code for quick scanning at hall turnstiles & proctor devices.</p>
                  <span className="inline-block text-[10px] font-bold text-orange-600 bg-orange-50 dark:bg-orange-950/40 px-2 py-0.5 rounded">PNG HIGH RES</span>
                </div>
                <button 
                  onClick={() => setShowQRModal(true)}
                  className="px-3 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl text-xs cursor-pointer shrink-0"
                >
                  View / Export QR
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 4: EXAM INSTRUCTIONS ================= */}
      {activeTab === 'instructions' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-6">
            <div className="pb-4 border-b border-gray-100 dark:border-slate-800">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-violet-500" />
                Institutional Examination Code of Conduct & Directives
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">Please review the mandatory regulations prior to entering the examination halls.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="p-5 bg-amber-500/5 border border-amber-500/20 rounded-2xl space-y-3">
                <h3 className="font-bold text-sm text-amber-800 dark:text-amber-300 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Reporting Time & Entry Gates
                </h3>
                <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-2 list-disc pl-4 leading-relaxed font-medium">
                  <li>Candidates must arrive at the examination hall <strong>30 minutes prior</strong> to scheduled start time.</li>
                  <li>Automated gate turnstiles will lock <strong>10 minutes before shift commencement</strong>. Late entry is strictly prohibited.</li>
                  <li>Morning Shift doors open at <strong>08:30 AM</strong>; Evening Shift doors open at <strong>01:00 PM</strong>.</li>
                </ul>
              </div>

              <div className="p-5 bg-violet-500/5 border border-violet-500/20 rounded-2xl space-y-3">
                <h3 className="font-bold text-sm text-violet-800 dark:text-violet-300 flex items-center gap-2">
                  <Shield className="w-4 h-4" /> Mandatory Credentials
                </h3>
                <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-2 list-disc pl-4 leading-relaxed font-medium">
                  <li>Physical <strong>University ID Card</strong> must be worn around the neck at all times inside the venue.</li>
                  <li>Printed copy of this official <strong>QR Admit Card</strong> must be placed on the desk corner.</li>
                </ul>
              </div>

              <div className="p-5 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl space-y-3">
                <h3 className="font-bold text-sm text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> Permitted Items inside Hall
                </h3>
                <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-2 list-disc pl-4 leading-relaxed font-medium">
                  <li>Blue / Black ballpoint pens, pencils, eraser, non-graphic ruler.</li>
                  <li>Clear transparent water bottle without paper labels.</li>
                  <li>Approved non-programmable scientific calculator (if course requires).</li>
                </ul>
              </div>

              <div className="p-5 bg-rose-500/5 border border-rose-500/20 rounded-2xl space-y-3">
                <h3 className="font-bold text-sm text-rose-800 dark:text-rose-300 flex items-center gap-2">
                  <XCircle className="w-4 h-4" /> Strictly Prohibited Items
                </h3>
                <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-2 list-disc pl-4 leading-relaxed font-medium">
                  <li>Smartphones, smartwatches, Bluetooth earbuds, or electronic memory storage.</li>
                  <li>Unregistered notes, textbooks, or unauthorized paper clips.</li>
                  <li>Any violation triggers immediate candidate cancellation under Rule 14-B.</li>
                </ul>
              </div>

            </div>

            {/* Emergency Contacts */}
            <div className="p-5 bg-gray-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5 text-sm">
                  <Phone className="w-4 h-4 text-violet-500" />
                  Examination Control Cell Contacts
                </h4>
                <p className="text-gray-500 dark:text-gray-400 mt-0.5">Reach out immediately for venue displacement or urgent medical assistance.</p>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-mono font-bold text-violet-600 dark:text-violet-400">
                <span>Hotline: +92 (51) 9047-111</span>
                <span>•</span>
                <span>Email: exams@nutech.edu.pk</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 5: HELP & SUPPORT CELL ================= */}
      {activeTab === 'support' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Submit Issue Ticket */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-violet-500" />
                  Report Examination Issue / Inquiry
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Submit concerns regarding seating placements, room clashes, or timetable discrepancies.</p>
              </div>

              {ticketSubmittedMsg && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Support ticket submitted successfully! Check ticket status on the right.
                </div>
              )}

              <form onSubmit={handleCreateTicket} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Issue Category</label>
                  <select 
                    value={ticketCategory}
                    onChange={(e) => setTicketCategory(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500 cursor-pointer"
                  >
                    <option value="Seat Allocation Issue">Seat Allocation Issue</option>
                    <option value="Timetable Issue">Timetable / Slot Clash</option>
                    <option value="Wrong Course">Wrong Course Registered</option>
                    <option value="Wrong Room">Wrong Room Assigned</option>
                    <option value="Technical Issue">Technical / QR Verification Error</option>
                    <option value="General Inquiry">General Examination Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Subject</label>
                  <input 
                    type="text"
                    required
                    placeholder="Brief summary of the issue..."
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Detailed Explanation</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="Provide full context regarding your room or timetable issue..."
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-all"
                >
                  <Send className="w-4 h-4" /> Submit Support Ticket
                </button>
              </form>
            </div>

            {/* Ticket Status Tracker */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-violet-500" />
                  Submitted Ticket History
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Track resolution status from the Controller of Examinations office.</p>
              </div>

              <div className="space-y-3">
                {tickets.map(tkt => (
                  <div key={tkt.id} className="p-4 bg-gray-50/70 dark:bg-slate-850/50 border border-gray-200/80 dark:border-slate-800 rounded-2xl space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="font-mono text-[10px] font-extrabold text-violet-600 dark:text-violet-400">{tkt.id}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        tkt.status === 'RESOLVED' 
                          ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' 
                          : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                      }`}>
                        {tkt.status}
                      </span>
                    </div>

                    <h4 className="font-bold text-xs text-gray-900 dark:text-white">{tkt.subject}</h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">Category: {tkt.category} • Date: {tkt.date}</p>

                    <div className="p-2.5 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-750 text-xs text-gray-700 dark:text-gray-300">
                      <span className="font-bold text-[10px] uppercase text-violet-500 block mb-0.5">Office Response:</span>
                      {tkt.response}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Sharing wizard dialog */}
      <WhatsAppShareWizard 
        isOpen={showShareWizard} 
        onClose={() => setShowShareWizard(false)} 
        student={activeStudent} 
        exams={exams} 
      />

      {/* Email wizard dialog */}
      <EmailShareWizard 
        isOpen={showEmailWizard} 
        onClose={() => setShowEmailWizard(false)} 
        student={activeStudent} 
        exams={exams} 
      />

      {/* QR Admit Card Modal */}
      {showQRModal && (
        <QRModal 
          student={activeStudent} 
          onClose={() => setShowQRModal(false)} 
        />
      )}

      {/* Official Admit Card Modal */}
      {showAdmitCardModal && (
        <AdmitCardModal 
          student={activeStudent}
          currentUserRole="Student"
          onClose={() => setShowAdmitCardModal(false)}
        />
      )}

    </div>
  );
}
