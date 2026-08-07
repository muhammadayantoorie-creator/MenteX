import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, Bell, Calendar, MapPin, UserCheck, ClipboardList, AlertTriangle, FileText, User, 
  Scan, Clock, Building2, Users, CheckCircle2, XCircle, AlertCircle, Printer, Download, Share2, 
  FileSpreadsheet, Mail, Phone, Edit3, Save, RefreshCw, Shield, ShieldCheck, Upload, X, Check, Eye, 
  Layers, Sparkles, ChevronRight, Image as ImageIcon, MessageSquare, Filter, ArrowUpRight, 
  Lock, Info, Copy, Sun, ZoomIn, ZoomOut, RotateCcw, CheckSquare,
  LayoutGrid as LayoutGridIcon, Bot, Mic, Volume2, VolumeX, Radio, Flame, Siren, Play, Pause, 
  BarChart3, PieChart, Activity, Send, HelpCircle
} from 'lucide-react';
import { Teacher, Student, Room, Exam, QRAttendanceRecord } from '../types';
import { QRScannerModal } from './QRScannerModal';
import { getAttendanceLogs } from '../utils/qrUtils';

function AdminSharedPublications({ teacher }: { teacher: any }) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Directives' | 'SOPs' | 'Manuals'>('All');

  const publications = [
    {
      id: 'PUB-2026-01',
      title: 'Standard Operating Procedures for Examination Conduct (2026)',
      category: 'SOPs',
      date: 'July 15, 2026',
      author: 'Office of Controller of Examinations',
      description: 'Comprehensive guidelines detailing invigilator responsibilities, student verification, unfair means handling, and answer book sealing.',
      fileSize: '2.4 MB PDF',
      isUrgent: true,
    },
    {
      id: 'PUB-2026-02',
      title: 'Digital QR Verification & Gate Clearance Directive',
      category: 'Directives',
      date: 'July 18, 2026',
      author: 'Academic Senate & IT Directorate',
      description: 'Mandatory instructions for scanning candidate QR admit cards prior to handing out terminal examination question sheets.',
      fileSize: '1.1 MB PDF',
      isUrgent: false,
    },
    {
      id: 'PUB-2026-03',
      title: 'Emergency Medical & Incident Escalation Protocol',
      category: 'Manuals',
      date: 'July 10, 2026',
      author: 'University Health & Security Board',
      description: 'Emergency contacts, medical room locations, and step-by-step reporting instructions for invigilators during active duty.',
      fileSize: '850 KB PDF',
      isUrgent: false,
    },
  ];

  const filteredPubs = publications.filter(p => activeCategory === 'All' || p.category === activeCategory);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#059669]" />
            Registrar & Controller Directives Library
          </h3>
          <p className="text-[11px] text-gray-400 mt-0.5">Official policies, examination manuals, and administrative circulars.</p>
        </div>

        <div className="flex items-center gap-1 bg-gray-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold">
          {(['All', 'Directives', 'SOPs', 'Manuals'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-2.5 py-1 rounded-lg text-[11px] transition-all cursor-pointer ${
                activeCategory === cat ? 'bg-[#059669] text-white shadow-xs' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {filteredPubs.map((pub) => (
          <div key={pub.id} className="p-4 bg-emerald-50/30 dark:bg-slate-800/40 rounded-2xl border border-emerald-100/80 dark:border-slate-700 flex flex-col justify-between space-y-2">
            <div>
              <div className="flex justify-between items-center text-[10px] mb-1">
                <span className="font-extrabold text-[#059669] uppercase bg-[#DFF8EB] px-2 py-0.5 rounded-md border border-[#B3E3CA]">{pub.category}</span>
                <span className="text-gray-400">{pub.date}</span>
              </div>
              <h4 className="font-extrabold text-xs text-gray-900 dark:text-white leading-tight">{pub.title}</h4>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{pub.description}</p>
            </div>

            <div className="pt-2 border-t border-gray-100 dark:border-slate-800 flex justify-between items-center text-[10px]">
              <span className="text-gray-400 font-mono">{pub.fileSize}</span>
              <button 
                onClick={() => alert(`Downloading ${pub.title}...`)}
                className="px-2.5 py-1 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3 h-3" /> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface TeacherDuty {
  id: string;
  courseCode: string;
  examName: string;
  department: string;
  date: string;
  time: string;
  shift: 'Morning Shift' | 'Evening Shift';
  reportingTime: string;
  room: string;
  building: string;
  floor: string;
  batch: string;
  section: string;
  studentsCount: number;
  capacity: number;
  status: 'Active Today' | 'Upcoming' | 'Completed' | 'Pending Approval';
}

interface TeacherPortalProps {
  currentTeacherEmail?: string;
  teachers?: Teacher[];
  students?: Student[];
  exams?: Exam[];
  rooms?: Room[];
  duties?: TeacherDuty[];
}

interface IncidentReport {
  id: string;
  incidentType: string;
  studentRoll: string;
  studentName?: string;
  roomNumber: string;
  severity: 'Low' | 'Medium' | 'High - Urgent';
  description: string;
  timestamp: string;
  status: 'Under Investigation' | 'Resolved' | 'Pending Admin Review';
  imageUrl?: string;
  caption?: string;
}

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: 'New Duty' | 'Duty Change' | 'Room Change' | 'Exam Cancellation' | 'Emergency Notification';
  timestamp: string;
  isRead: boolean;
}

interface AnnouncementItem {
  id: string;
  title: string;
  sender: string;
  message: string;
  priority: 'Urgent' | 'Normal' | 'High';
  date: string;
  category: 'Urgent Notice' | 'Controller Directive' | 'Room Change' | 'Schedule Update' | 'Emergency Alert';
  isRead: boolean;
}

// Tilt 3D Card Animation Container
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string; key?: React.Key }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateXValue = ((y - centerY) / centerY) * -3;
    const rotateYValue = ((x - centerX) / centerX) * 3;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: 'transform 0.15s ease-out',
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export function TeacherPortal({
  currentTeacherEmail = 'teacher@university.edu',
  teachers = [],
  students = [],
  rooms = [],
}: TeacherPortalProps) {

  // Current logged in teacher details
  const activeTeacher = useMemo(() => {
    return teachers.find(t => t.email.toLowerCase() === currentTeacherEmail.toLowerCase()) || {
      id: 'TCH-902',
      name: 'Dr. Muhammad Asif',
      department: 'Software Engineering',
      email: currentTeacherEmail,
      phone: '+92-300-1234567',
      availability: 'Available' as const,
      maxDuties: 6,
      assignedDuties: 4,
    };
  }, [teachers, currentTeacherEmail]);

  // Tab State
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'schedule' | 'timeline' | 'duty_completion' | 'room_map' | 'verify_student' | 'attendance' | 'incidents' | 'timetable' | 'reports' | 'announcements' | 'notifications' | 'profile' | 'ai_assistant' | 'timer' | 'analytics'
  >('dashboard');

  // SMART EXAM DUTY COMPLETION & CHECKLIST STATE
  const [smartChecklist, setSmartChecklist] = useState([
    { id: 'chk_1', text: 'Reported to examination room', required: true, completed: true, category: 'Arrival & Setup' },
    { id: 'chk_2', text: 'Verified assigned examination room', required: true, completed: true, category: 'Arrival & Setup' },
    { id: 'chk_3', text: 'Student identity verified', required: true, completed: true, category: 'Verification' },
    { id: 'chk_4', text: 'QR verification completed', required: true, completed: true, category: 'Verification' },
    { id: 'chk_5', text: 'Student attendance completed', required: true, completed: true, category: 'Attendance' },
    { id: 'chk_6', text: 'Late students recorded', required: true, completed: true, category: 'Attendance' },
    { id: 'chk_7', text: 'Absent students recorded', required: true, completed: true, category: 'Attendance' },
    { id: 'chk_8', text: 'Extra answer sheets issued (if applicable)', required: false, completed: true, category: 'Answer Sheets' },
    { id: 'chk_9', text: 'Cheating incidents recorded (if any)', required: false, completed: true, category: 'Incidents' },
    { id: 'chk_10', text: 'Medical incidents recorded (if any)', required: false, completed: true, category: 'Incidents' },
    { id: 'chk_11', text: 'Attendance sheet signed', required: true, completed: true, category: 'Signatures' },
    { id: 'chk_12', text: 'Student signatures completed', required: true, completed: true, category: 'Signatures' },
    { id: 'chk_13', text: 'Answer sheets collected', required: true, completed: true, category: 'Collection' },
    { id: 'chk_14', text: 'Answer sheets counted', required: true, completed: true, category: 'Collection' },
    { id: 'chk_15', text: 'Total answer sheets match total present students', required: true, completed: true, category: 'Reconciliation' },
    { id: 'chk_16', text: 'Question papers collected', required: true, completed: true, category: 'Collection' },
    { id: 'chk_17', text: 'Examination room checked', required: true, completed: true, category: 'Handover' },
    { id: 'chk_18', text: 'Lost items reported', required: false, completed: true, category: 'Handover' },
    { id: 'chk_19', text: 'Incident report submitted (if required)', required: false, completed: true, category: 'Handover' },
    { id: 'chk_20', text: 'Examination room handed over', required: true, completed: true, category: 'Handover' },
  ]);

  const [collectedAnswerSheetsInput, setCollectedAnswerSheetsInput] = useState<string>('25');
  const [digitalSignatureInput, setDigitalSignatureInput] = useState<string>('Dr. M. Asif');
  const [signatureMode, setSignatureMode] = useState<'typed' | 'drawn'>('typed');
  const [dutyCompletionNotes, setDutyCompletionNotes] = useState<string>('All answer scripts collected in roll call order and sealed in official envelope.');

  // Duty Completion Result State
  const [dutyCompletedSuccess, setDutyCompletedSuccess] = useState<boolean>(false);
  const [completionTimestamp, setCompletionTimestamp] = useState<string | null>(null);
  const [signatureHash, setSignatureHash] = useState<string | null>(null);
  const [adminNotificationSent, setAdminNotificationSent] = useState<boolean>(false);
  const [showDutyReportModal, setShowDutyReportModal] = useState<boolean>(false);
  const [completionErrorMsg, setCompletionErrorMsg] = useState<string | null>(null);

  // Scanner modal state
  const [showScannerModal, setShowScannerModal] = useState(false);

  // Selected Room for Exam Room Management & Attendance Roster
  const [selectedRoom, setSelectedRoom] = useState<string>('Lecture Room 402');

  // Zoom Level for Room Seat Map
  const [zoomLevel, setZoomLevel] = useState<number>(1.0);

  // Verification Failure Simulation State
  const [verificationErrorReason, setVerificationErrorReason] = useState<string | null>(null);

  // Duty Slip Modal State
  const [selectedDutyForSlip, setSelectedDutyForSlip] = useState<TeacherDuty | null>(null);

  // Share Duty Modal State
  const [selectedDutyForShare, setSelectedDutyForShare] = useState<TeacherDuty | null>(null);
  const [shareCopied, setShareCopied] = useState(false);

  // FEATURE 1: AI INVIGILATOR ASSISTANT STATE
  const [showAiAssistantModal, setShowAiAssistantModal] = useState<boolean>(false);
  const [aiChatMessages, setAiChatMessages] = useState<Array<{
    id: string;
    sender: 'user' | 'ai';
    text: string;
    timestamp: string;
    category?: string;
    sources?: string[];
  }>>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Greetings Dr. Muhammad Asif! I am your AI Invigilator Assistant. How may I assist you with examination rules, student verification SOPs, seating management, or emergency protocols today?',
      timestamp: '09:00 AM',
      category: 'System',
      sources: ['University Invigilation Manual Section 4.2', 'Academic Conduct Policy 2026'],
    }
  ]);
  const [aiQueryInput, setAiQueryInput] = useState<string>('');
  const [isVoiceActive, setIsVoiceActive] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [manualSearchQuery, setManualSearchQuery] = useState<string>('');

  // FEATURE 2: EMERGENCY SOS STATE
  const [showSosModal, setShowSosModal] = useState<boolean>(false);
  const [activeEmergencyBanner, setActiveEmergencyBanner] = useState<{
    id: string;
    incidentType: string;
    room: string;
    time: string;
    description: string;
  } | null>(null);
  const [sosType, setSosType] = useState<string>('Medical Emergency');
  const [sosDescription, setSosDescription] = useState<string>('Student experiencing sudden acute dizziness and chest pain during Section A exam.');
  const [sosRecipients, setSosRecipients] = useState({
    controller: true,
    admin: true,
    security: true,
    it: true,
  });

  // FEATURE 3: LIVE EXAM TIMER STATE
  const [examTimerRunning, setExamTimerRunning] = useState<boolean>(true);
  const [examRemainingSeconds, setExamRemainingSeconds] = useState<number>(5050); // ~1h 24m 10s
  const [examTotalSeconds] = useState<number>(10800); // 3 Hours total
  const [examAnnouncements, setExamAnnouncements] = useState<Array<{ id: string; text: string; time: string }>>([
    { id: 'ann-1', text: 'Exam Started at 09:00 AM. Silence in room strictly enforced.', time: '09:00 AM' },
    { id: 'ann-2', text: 'Milestone Notice: 2 Hours Remaining. Ensure candidate admit cards are verified.', time: '10:00 AM' },
  ]);

  // LIVE TIMER TICK EFFECT
  useEffect(() => {
    let timer: any;
    if (examTimerRunning) {
      timer = setInterval(() => {
        setExamRemainingSeconds(prev => {
          if (prev <= 1) {
            setExamTimerRunning(false);
            setExamAnnouncements(a => [{ id: `ann-${Date.now()}`, text: '🚨 EXAM TIME FINISHED! Please collect all answer scripts immediately.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...a]);
            return 0;
          }
          if (prev === 3600) {
            setExamAnnouncements(a => [{ id: `ann-${Date.now()}`, text: '📢 Announcement: Exactly 1 Hour Remaining in examination.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...a]);
          } else if (prev === 1800) {
            setExamAnnouncements(a => [{ id: `ann-${Date.now()}`, text: '📢 Announcement: 30 Minutes Remaining. Complete signature entries.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...a]);
          } else if (prev === 600) {
            setExamAnnouncements(a => [{ id: `ann-${Date.now()}`, text: '📢 Announcement: 10 Minutes Remaining! No student may leave hall.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...a]);
          } else if (prev === 300) {
            setExamAnnouncements(a => [{ id: `ann-${Date.now()}`, text: '⚠️ Announcement: 5 Minutes Remaining! Count extra answer sheets.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...a]);
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [examTimerRunning]);

  // FEATURE 4: SEATING VERIFICATION LOGS STATE
  const [seatingVerificationLogs, setSeatingVerificationLogs] = useState<Array<{
    id: string;
    studentName: string;
    rollNumber: string;
    assignedSeat: string;
    actualSeat: string;
    status: 'Correct Seat' | 'Wrong Seat' | 'Relocated';
    timestamp: string;
  }>>([
    { id: 'v-1', studentName: 'Ali Raza', rollNumber: 'FA23-BCS-001', assignedSeat: 'Seat #01', actualSeat: 'Seat #01', status: 'Correct Seat', timestamp: '09:05 AM' },
    { id: 'v-2', studentName: 'Fatima Malik', rollNumber: 'FA23-BCS-014', assignedSeat: 'Seat #14', actualSeat: 'Seat #14', status: 'Correct Seat', timestamp: '09:08 AM' },
    { id: 'v-3', studentName: 'Zainab Bibi', rollNumber: 'FA23-BCS-028', assignedSeat: 'Seat #05', actualSeat: 'Seat #18', status: 'Wrong Seat', timestamp: '09:12 AM' },
  ]);

  // FEATURE 5: POST EXAM ANALYTICS FILTER STATE
  const [analyticsFilter, setAnalyticsFilter] = useState<'Today' | 'Terminal Semester' | 'Annual Summary'>('Today');

  // AI Assistant Query Handler
  const handleSendAiMessage = (queryText?: string) => {
    const textToSend = queryText || aiQueryInput;
    if (!textToSend || textToSend.trim().length === 0) return;

    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user' as const,
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setAiChatMessages(prev => [...prev, userMsg]);
    setAiQueryInput('');

    setTimeout(() => {
      let aiReply = "For detailed examination policy guidance, please refer to the Office of Controller of Examinations manual. Standard procedure requires verifying admit cards, logging attendance, and maintaining room silence.";
      let category = "Invigilation Policy";
      let sources = ["Examination Conduct Manual Section 3"];

      const lower = textToSend.toLowerCase();
      if (lower.includes('admit card') || lower.includes('id card') || lower.includes('verification')) {
        aiReply = "If a student forgets their Admit Card: 1) Verify identity via CNIC or University Student Portal ID. 2) Perform QR Verification on the portal. 3) Issue a provisional slip from Superintendent Office if verified in roster.";
        category = "Identity Verification";
        sources = ["Student Verification SOP Clause 2.1", "Gate Clearance Directive 2026"];
      } else if (lower.includes('cheat') || lower.includes('misconduct') || lower.includes('material')) {
        aiReply = "Unfair Means (UMC) Procedure: 1) Immediately confiscate unauthorized materials. 2) Mark the answer sheet with RED pen at the exact time. 3) Provide student a fresh answer sheet for remaining time. 4) Fill out Incident Report and attach evidence.";
        category = "Incident Protocol";
        sources = ["University Malpractice Ordinance Act 14"];
      } else if (lower.includes('emergency') || lower.includes('sos') || lower.includes('medical')) {
        aiReply = "In case of Medical or Safety Emergency: Click the RED Emergency SOS button in the portal header. This alerts Controller, Security, and Campus Medical Unit with your exact room location (Lecture Room 402, Block A).";
        category = "Emergency SOS";
        sources = ["Campus Emergency SOP Section 1"];
      } else if (lower.includes('extra sheet') || lower.includes('supplementary')) {
        aiReply = "Supplementary Answer Sheets: Issue only when main 24-page booklet is filled. Write student roll number and booklet serial number on supplementary sheet, and log count in Duty Completion Checklist.";
        category = "Answer Booklet Rules";
        sources = ["Answer Script Management Manual"];
      } else if (lower.includes('time') || lower.includes('duration') || lower.includes('leave')) {
        aiReply = "Timing Regulations: No candidate is allowed to leave the exam hall during the first 30 minutes or the last 15 minutes of the exam duration. Make verbal announcements at 1 hour, 30 min, and 10 min remaining.";
        category = "Timing & Hall Discipline";
        sources = ["Exam Time Regulation Bylaw 9"];
      }

      const aiMsg = {
        id: `msg-${Date.now() + 1}`,
        sender: 'ai' as const,
        text: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        category,
        sources,
      };

      setAiChatMessages(prev => [...prev, aiMsg]);
      if (isSpeaking && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(aiReply);
        window.speechSynthesis.speak(utterance);
      }
    }, 500);
  };

  // Emergency SOS Broadcast Handler
  const handleTriggerEmergencySos = () => {
    const sosId = `SOS-${Date.now()}`;
    const newAlert = {
      id: sosId,
      incidentType: sosType,
      room: 'Lecture Room 402',
      floor: '2nd Floor',
      block: 'Academic Block A',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      description: sosDescription,
      teacherName: activeTeacher.name,
      status: 'CRITICAL ALERT BROADCAST',
    };

    setActiveEmergencyBanner({
      id: sosId,
      incidentType: sosType,
      room: 'Lecture Room 402',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      description: sosDescription,
    });
    setShowSosModal(false);

    // Push notification entry
    setNotifications(prev => [
      {
        id: `NOTIF-SOS-${Date.now()}`,
        title: `🚨 EMERGENCY SOS BROADCAST: ${sosType}`,
        message: `High-priority dispatch sent for Lecture Room 402 (${sosDescription}). Security & Medical teams notified.`,
        category: 'Incident Alert',
        timestamp: 'Just now',
        isRead: false,
      },
      ...prev,
    ]);
  };

  // Live Clock
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Countdown timer for today's active exam (Starts in 01h 24m 10s)
  const [countdown, setCountdown] = useState({ hours: 1, minutes: 24, seconds: 10 });
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Submit Smart Duty Completion Handler
  const handleCompleteDutySubmit = () => {
    const presentStudentsCount = candidates.filter(c => c.status === 'Present' || c.status === 'Late').length;
    const collectedCountNum = Number(collectedAnswerSheetsInput) || 0;
    const uncompletedMandatory = smartChecklist.filter(i => i.required && !i.completed);

    if (uncompletedMandatory.length > 0) {
      setCompletionErrorMsg(`Validation Error: ${uncompletedMandatory.length} mandatory checklist tasks are still pending. Please mark them as completed.`);
      return;
    }

    if (collectedCountNum !== presentStudentsCount) {
      setCompletionErrorMsg(`Answer Sheet Mismatch: Entered count (${collectedCountNum}) does not match present students (${presentStudentsCount}). Please recount before completion.`);
      return;
    }

    if (!digitalSignatureInput || digitalSignatureInput.trim().length === 0) {
      setCompletionErrorMsg('Teacher digital signature is required before completing duty.');
      return;
    }

    setCompletionErrorMsg(null);
    const now = new Date();
    const formattedTimestamp = now.toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric'
    }) + ' at ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const generatedHash = `SIG-EXAM-${now.getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    setCompletionTimestamp(formattedTimestamp);
    setSignatureHash(generatedHash);
    setDutyCompletedSuccess(true);
    setAdminNotificationSent(true);
    setShowDutyReportModal(true);

    // Push notification entry for Administrator
    setNotifications(prev => [
      {
        id: `NOTIF-COMP-${Date.now()}`,
        title: 'Duty Handover Completed',
        message: `Dr. Muhammad Asif submitted Duty Report for Lecture Room 402 (${presentStudentsCount} present, ${collectedCountNum} answer scripts collected). Hash: ${generatedHash}`,
        category: 'New Duty',
        timestamp: 'Just now',
        isRead: false,
      },
      ...prev,
    ]);
  };
  const [timelineTasks, setTimelineTasks] = useState([
    { id: '1', time: '08:00 AM', title: 'Report to Academic Block A', desc: 'Sign official invigilation register at Superintendent Office.', completed: true, active: false },
    { id: '2', time: '08:15 AM', title: 'Collect Attendance Sheet & Question Envelopes', desc: 'Retrieve sealed question envelopes and serial answer booklets.', completed: true, active: false },
    { id: '3', time: '08:30 AM', title: 'Open Examination Room 402', desc: 'Inspect bench alignment, whiteboards, and security clock.', completed: true, active: false },
    { id: '4', time: '09:00 AM', title: 'Verify Students & Scan Admit Card QR', desc: 'Verify candidate identity photos, seat allocation, and hall clearance.', completed: true, active: false },
    { id: '5', time: '09:15 AM', title: 'Distribute Question Papers & Answer Books', desc: 'Hand out main answer scripts and read examination regulations.', completed: false, active: true },
    { id: '6', time: '09:30 AM', title: 'Start Examination Session', desc: 'Announce official start time (09:30 AM - 12:00 PM).', completed: false, active: false },
    { id: '7', time: '11:00 AM', title: 'Mid Examination Check & Attendance Cross-Tally', desc: 'Count total answer scripts in room and verify roll call list.', completed: false, active: false },
    { id: '8', time: '12:00 PM', title: 'Collect Answer Sheets & Count Serials', desc: 'Collect answer books in numerical roll order at exam conclusion.', completed: false, active: false },
    { id: '9', time: '12:15 PM', title: 'Submit Attendance & Seal Envelopes', desc: 'Sign register, seal answer bags with tamper-evident tape.', completed: false, active: false },
    { id: '10', time: '12:30 PM', title: 'Complete Duty & Hand Over to Controller Desk', desc: 'Deposit sealed bags at Controller Secret Desk and finish duty.', completed: false, active: false },
  ]);

  // Faculty Profile Form State
  const [teacherProfile, setTeacherProfile] = useState({
    name: activeTeacher.name,
    designation: 'Associate Professor & Senior Invigilator',
    department: activeTeacher.department,
    faculty: 'Faculty of Computing & Engineering',
    employeeId: 'EMP-SE-2084',
    email: activeTeacher.email,
    phone: activeTeacher.phone || '+92-300-1234567',
    office: 'Academic Block A, Office 304',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    bio: 'Senior faculty supervising terminal examinations, architecture assessments, and thesis evaluations.',
    preferredShift: 'Morning Shift',
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');

  // Sample Invigilation Duties List with detailed fields
  const [dutiesList, setDutiesList] = useState<TeacherDuty[]>([
    {
      id: 'DUTY-101',
      courseCode: 'SE-214',
      examName: 'Software Architecture & Design',
      department: 'Software Engineering',
      date: '2026-07-24',
      time: '09:00 AM - 12:00 PM',
      shift: 'Morning Shift',
      reportingTime: '08:30 AM (30m prior)',
      room: 'Lecture Room 402',
      building: 'Academic Block A',
      floor: '2nd Floor',
      batch: '2023-2027',
      section: 'Section A',
      studentsCount: 60,
      capacity: 75,
      status: 'Active Today',
    },
    {
      id: 'DUTY-102',
      courseCode: 'CS-301',
      examName: 'Database Management Systems',
      department: 'Computer Science',
      date: '2026-07-26',
      time: '01:30 PM - 04:30 PM',
      shift: 'Evening Shift',
      reportingTime: '01:00 PM (30m prior)',
      room: 'Examination Hall A',
      building: 'Central Exam Complex',
      floor: 'Ground Floor',
      batch: '2023-2027',
      section: 'Section B',
      studentsCount: 120,
      capacity: 150,
      status: 'Upcoming',
    },
    {
      id: 'DUTY-103',
      courseCode: 'AI-402',
      examName: 'Deep Learning & Neural Networks',
      department: 'Artificial Intelligence',
      date: '2026-07-28',
      time: '09:00 AM - 12:00 PM',
      shift: 'Morning Shift',
      reportingTime: '08:30 AM (30m prior)',
      room: 'Lecture Room 301',
      building: 'Academic Block B',
      floor: '3rd Floor',
      batch: '2022-2026',
      section: 'Section A',
      studentsCount: 45,
      capacity: 50,
      status: 'Upcoming',
    },
    {
      id: 'DUTY-104',
      courseCode: 'SE-101',
      examName: 'Programming Fundamentals',
      department: 'Software Engineering',
      date: '2026-07-20',
      time: '09:00 AM - 12:00 PM',
      shift: 'Morning Shift',
      reportingTime: '08:30 AM',
      room: 'Lab 204',
      building: 'IT Block',
      floor: '1st Floor',
      batch: '2024-2028',
      section: 'Section C',
      studentsCount: 50,
      capacity: 55,
      status: 'Completed',
    },
  ]);

  // Candidates for Attendance & Room Seating Map (Feature 1 & Feature 3)
  const [candidates, setCandidates] = useState([
    { id: '1', name: 'Muhammad Ahmad', rollNumber: 'FA23-BSE-001', department: 'Software Engineering', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench A-01', verifiedAt: '08:42 AM' },
    { id: '2', name: 'Fatima Noor', rollNumber: 'FA23-BSE-014', department: 'Software Engineering', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench A-02', verifiedAt: '08:45 AM' },
    { id: '3', name: 'Ali Raza', rollNumber: 'FA23-BSE-022', department: 'Software Engineering', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Absent' as const, seatNumber: 'Bench A-03', verifiedAt: '' },
    { id: '4', name: 'Zainab Bibi', rollNumber: 'FA23-BSE-035', department: 'Software Engineering', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench A-04', verifiedAt: '08:48 AM' },
    { id: '5', name: 'Usman Ghani', rollNumber: 'FA23-BSE-041', department: 'Software Engineering', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Late' as const, seatNumber: 'Bench A-05', verifiedAt: '09:12 AM' },
    { id: '6', name: 'Ayesha Khan', rollNumber: 'FA23-BSE-050', department: 'Software Engineering', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench A-06', verifiedAt: '08:50 AM' },
    
    { id: '7', name: 'Hassan Ali', rollNumber: 'FA23-BSE-055', department: 'Software Engineering', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench B-01', verifiedAt: '08:52 AM' },
    { id: '8', name: 'Mariam Sajid', rollNumber: 'FA23-BSE-060', department: 'Software Engineering', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Medical Leave' as const, seatNumber: 'Bench B-02', verifiedAt: '' },
    { id: '9', name: 'Bilal Tariq', rollNumber: 'FA23-BSE-068', department: 'Software Engineering', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench B-03', verifiedAt: '08:55 AM' },
    { id: '10', name: 'Sana Malik', rollNumber: 'FA23-BSE-072', department: 'Software Engineering', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench B-04', verifiedAt: '08:56 AM' },
    { id: '11', name: 'Hamza Farooq', rollNumber: 'FA23-BSE-080', department: 'Software Engineering', semester: 6, section: 'Section B', batch: '2023-2027', status: 'Absent' as const, seatNumber: 'Bench B-05', verifiedAt: '' },
    { id: '12', name: 'Khadija Imran', rollNumber: 'FA23-BSE-088', department: 'Software Engineering', semester: 6, section: 'Section B', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench B-06', verifiedAt: '08:58 AM' },

    { id: '13', name: 'Omer Aslam', rollNumber: 'FA23-BSE-094', department: 'Software Engineering', semester: 6, section: 'Section B', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench C-01', verifiedAt: '09:00 AM' },
    { id: '14', name: 'Laiba Shah', rollNumber: 'FA23-BSE-102', department: 'Software Engineering', semester: 6, section: 'Section B', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench C-02', verifiedAt: '09:02 AM' },
    { id: '15', name: 'Saad Mahmood', rollNumber: 'FA23-BSE-110', department: 'Software Engineering', semester: 6, section: 'Section B', batch: '2023-2027', status: 'Vacant' as const, seatNumber: 'Bench C-03', verifiedAt: '' },
    { id: '16', name: 'Amna Parveen', rollNumber: 'FA23-BSE-118', department: 'Software Engineering', semester: 6, section: 'Section B', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench C-04', verifiedAt: '09:04 AM' },
    { id: '17', name: 'Daniyal Noman', rollNumber: 'FA23-BSE-125', department: 'Software Engineering', semester: 6, section: 'Section B', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench C-05', verifiedAt: '09:05 AM' },
    { id: '18', name: 'Anum Javed', rollNumber: 'FA23-BSE-130', department: 'Software Engineering', semester: 6, section: 'Section B', batch: '2023-2027', status: 'Late' as const, seatNumber: 'Bench C-06', verifiedAt: '09:18 AM' },

    { id: '19', name: 'Shahzaib Khattak', rollNumber: 'FA23-BCS-005', department: 'Computer Science', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench D-01', verifiedAt: '08:44 AM' },
    { id: '20', name: 'Sidra Tul Muntaha', rollNumber: 'FA23-BCS-012', department: 'Computer Science', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench D-02', verifiedAt: '08:47 AM' },
    { id: '21', name: 'Waqar Younis', rollNumber: 'FA23-BCS-020', department: 'Computer Science', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Vacant' as const, seatNumber: 'Bench D-03', verifiedAt: '' },
    { id: '22', name: 'Rabia Anwar', rollNumber: 'FA23-BCS-028', department: 'Computer Science', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench D-04', verifiedAt: '08:51 AM' },
    { id: '23', name: 'Noman Zafar', rollNumber: 'FA23-BCS-036', department: 'Computer Science', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Misconduct' as const, seatNumber: 'Bench D-05', verifiedAt: '' },
    { id: '24', name: 'Hiba Qureshi', rollNumber: 'FA23-BCS-044', department: 'Computer Science', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench D-06', verifiedAt: '08:53 AM' },

    { id: '25', name: 'Fahad Mustafa', rollNumber: 'FA23-BAI-002', department: 'Artificial Intelligence', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench E-01', verifiedAt: '08:40 AM' },
    { id: '26', name: 'Iqra Majeed', rollNumber: 'FA23-BAI-010', department: 'Artificial Intelligence', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench E-02', verifiedAt: '08:43 AM' },
    { id: '27', name: 'Haris Rauf', rollNumber: 'FA23-BAI-018', department: 'Artificial Intelligence', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench E-03', verifiedAt: '08:46 AM' },
    { id: '28', name: 'Zoya Rehan', rollNumber: 'FA23-BAI-025', department: 'Artificial Intelligence', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Absent' as const, seatNumber: 'Bench E-04', verifiedAt: '' },
    { id: '29', name: 'Adnan Sami', rollNumber: 'FA23-BAI-031', department: 'Artificial Intelligence', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench E-05', verifiedAt: '08:49 AM' },
    { id: '30', name: 'Minaal Khan', rollNumber: 'FA23-BAI-040', department: 'Artificial Intelligence', semester: 6, section: 'Section A', batch: '2023-2027', status: 'Present' as const, seatNumber: 'Bench E-06', verifiedAt: '08:54 AM' },
  ]);

  // Attendance Filters (Feature 3)
  const [attendanceDeptFilter, setAttendanceDeptFilter] = useState('All');
  const [attendanceSectionFilter, setAttendanceSectionFilter] = useState('All');
  const [attendanceBatchFilter, setAttendanceBatchFilter] = useState('All');
  const [attendanceSearch, setAttendanceSearch] = useState('');

  // Candidate Search in Verification Tab
  const [verifySearch, setVerifySearch] = useState('');

  // Selected Student Seat detail popup state in Room Map
  const [selectedSeatStudent, setSelectedSeatStudent] = useState<typeof candidates[0] | null>(null);

  // Search student in room seat map
  const [seatSearchQuery, setSeatSearchQuery] = useState('');

  // Search & Filter controls for Schedule
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [filterShift, setFilterShift] = useState('All');

  // Incident Reports State
  const [incidents, setIncidents] = useState<IncidentReport[]>([
    {
      id: 'INC-2026-089',
      incidentType: 'Cheating / Unfair Means',
      studentRoll: 'FA23-BSE-041',
      studentName: 'Usman Ghani',
      roomNumber: 'Lecture Room 402',
      severity: 'High - Urgent',
      description: 'Candidate found holding unauthorized notes hidden under question paper during Section B assessment.',
      timestamp: '2026-07-24 09:35 AM',
      status: 'Under Investigation',
      imageUrl: 'https://images.unsplash.com/photo-1584697964409-3991be240351?auto=format&fit=crop&q=80&w=400',
      caption: 'Confiscated formula cheat sheet material',
    }
  ]);

  const [newIncident, setNewIncident] = useState({
    type: 'Cheating / Unfair Means',
    studentRoll: '',
    severity: 'Medium' as 'Low' | 'Medium' | 'High - Urgent',
    description: '',
    imageUrl: '',
    caption: '',
  });
  const [incidentImagePreview, setIncidentImagePreview] = useState<string | null>(null);

  // Selected Incident for Detail Modal
  const [selectedIncidentForView, setSelectedIncidentForView] = useState<IncidentReport | null>(null);

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'NOTIF-1',
      title: 'Duty Location Updated',
      message: 'Invigilation duty for SE-214 moved to Lecture Room 402 (Academic Block A).',
      category: 'Room Change',
      timestamp: '10 minutes ago',
      isRead: false,
    },
    {
      id: 'NOTIF-2',
      title: 'New Invigilation Duty Assigned',
      message: 'Controller office assigned Database Systems exam duty on July 26th (Evening Shift).',
      category: 'New Duty',
      timestamp: '1 hour ago',
      isRead: false,
    },
    {
      id: 'NOTIF-3',
      title: 'Emergency Circular - Invigilator Guidelines',
      message: 'Ensure strict verification of student QR admit cards before granting entry to examination halls.',
      category: 'Emergency Notification',
      timestamp: '3 hours ago',
      isRead: true,
    },
  ]);

  // Announcements Feed State
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([
    {
      id: 'ANC-01',
      title: 'Mandatory Admit Card Barcode Clearance Protocol',
      sender: 'Prof. Dr. Tariq Mahmood (Controller of Examinations)',
      message: 'All invigilators are required to verify student admit card QR codes using the Faculty Portal scanner prior to handing out answer books.',
      priority: 'Urgent',
      date: '24 July 2026',
      category: 'Controller Directive',
      isRead: false,
    },
    {
      id: 'ANC-02',
      title: 'Central Air Conditioning Maintenance in Exam Block B',
      sender: 'University Registrar Office',
      message: 'Lecture Room 301 exam duties have been adjusted to ensure active ventilation. Reporting time remains 30 minutes before exam start.',
      priority: 'High',
      date: '23 July 2026',
      category: 'Room Change',
      isRead: false,
    },
    {
      id: 'ANC-03',
      title: 'Answer Sheet Sealed Bag Submission Guidelines',
      sender: 'Chief Superintendent Examinations',
      message: 'Sealed answer sheet bags must be deposited directly to the Registrar Secret Desk immediately within 20 minutes post exam conclusion.',
      priority: 'Normal',
      date: '22 July 2026',
      category: 'Urgent Notice',
      isRead: true,
    },
  ]);

  // Timetable View Mode (Daily, Weekly, Monthly)
  const [timetableViewMode, setTimetableViewMode] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  // Filtered Duties Logic
  const filteredDuties = useMemo(() => {
    return dutiesList.filter(duty => {
      const matchesSearch = 
        duty.courseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        duty.examName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        duty.room.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDept = filterDepartment === 'All' || duty.department === filterDepartment;
      const matchesShift = filterShift === 'All' || duty.shift === filterShift;

      return matchesSearch && matchesDept && matchesShift;
    });
  }, [dutiesList, searchQuery, filterDepartment, filterShift]);

  // Attendance Status Toggles
  const handleStatusChange = (id: string, newStatus: 'Present' | 'Absent' | 'Late' | 'Medical Leave' | 'Misconduct') => {
    setCandidates(prev => prev.map(c => {
      if (c.id === id) {
        const timeStr = newStatus === 'Present' || newStatus === 'Late' ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
        return { ...c, status: newStatus as any, verifiedAt: timeStr };
      }
      return c;
    }));
  };

  const handleMarkAllPresent = () => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCandidates(prev => prev.map(c => ({ ...c, status: 'Present', verifiedAt: timeStr })));
  };

  const handleMarkUnverifiedAbsent = () => {
    setCandidates(prev => prev.map(c => c.status === 'Absent' ? c : c));
  };

  // Image Upload Handler for Incidents
  const handleIncidentImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setIncidentImagePreview(reader.result as string);
        setNewIncident(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Create Incident Submit Handler
  const handleCreateIncident = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIncident.description.trim()) {
      alert('Please enter incident details statement.');
      return;
    }

    const created: IncidentReport = {
      id: `INC-2026-${Math.floor(100 + Math.random() * 900)}`,
      incidentType: newIncident.type,
      studentRoll: newIncident.studentRoll || 'N/A',
      studentName: candidates.find(c => c.rollNumber.toLowerCase() === newIncident.studentRoll.toLowerCase())?.name || 'Candidate',
      roomNumber: selectedRoom,
      severity: newIncident.severity,
      description: newIncident.description,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Pending Admin Review',
      imageUrl: incidentImagePreview || undefined,
      caption: newIncident.caption || undefined,
    };

    setIncidents(prev => [created, ...prev]);
    setNewIncident({ type: 'Cheating / Unfair Means', studentRoll: '', severity: 'Medium', description: '', imageUrl: '', caption: '' });
    setIncidentImagePreview(null);
    alert(`Incident Report ${created.id} submitted successfully to the Controller of Examinations.`);
  };

  // Save Profile Handler
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditingProfile(false);
    setProfileSuccessMsg('Faculty profile details updated successfully!');
    setTimeout(() => setProfileSuccessMsg(''), 4000);
  };

  // Searched Student in Verification Tab
  const searchedStudent = useMemo(() => {
    if (!verifySearch.trim()) return null;
    return students.find(
      s => s.rollNumber.toLowerCase().includes(verifySearch.toLowerCase()) || 
           s.name.toLowerCase().includes(verifySearch.toLowerCase())
    ) || candidates.find(
      c => c.rollNumber.toLowerCase().includes(verifySearch.toLowerCase()) ||
           c.name.toLowerCase().includes(verifySearch.toLowerCase())
    );
  }, [verifySearch, students, candidates]);

  // Check duplicate scan status
  const duplicateScanLog = useMemo(() => {
    if (!searchedStudent) return null;
    const logs = getAttendanceLogs();
    return logs.find(l => l.rollNumber.toLowerCase() === searchedStudent.rollNumber.toLowerCase());
  }, [searchedStudent]);

  // Handle Verify Student Action
  const handleVerifyStudentAction = (studentName: string, studentRoll: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCandidates(prev => prev.map(c => {
      if (c.rollNumber.toLowerCase() === studentRoll.toLowerCase()) {
        return { ...c, status: 'Present', verifiedAt: timeStr };
      }
      return c;
    }));
    alert(`Identity Verified! ${studentName} (${studentRoll}) granted exam entrance for ${selectedRoom}.`);
    setVerifySearch('');
  };

  // Print Document Helper
  const handlePrintDocument = (title: string, contentHtml: string) => {
    const printWindow = window.open('', '_blank', 'width=850,height=900');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #111827; }
            h1 { color: #047857; font-size: 24px; border-bottom: 3px solid #059669; padding-bottom: 8px; margin-bottom: 20px; }
            .header-info { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 24px; color: #4b5563; }
            table { width: 100%; border-collapse: collapse; margin-top: 16px; }
            th, td { border: 1px solid #d1d5db; padding: 10px 12px; font-size: 12px; text-align: left; }
            th { background-color: #f0fdf4; color: #047857; font-weight: bold; }
            .footer { margin-top: 50px; text-align: center; font-size: 11px; color: #9ca3af; border-top: 1px dashed #d1d5db; padding-top: 12px; }
            .seal-box { border: 2px solid #059669; color: #047857; padding: 12px; text-align: center; font-weight: bold; border-radius: 8px; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <div>
              <h1 style="margin: 0;">NUTECH UNIVERSITY EXAMINATIONS</h1>
              <p style="margin: 4px 0 0 0; font-size: 12px; color: #6b7280;">Office of the Controller of Examinations • Faculty Invigilation Portal</p>
            </div>
            <div style="text-align: right; font-size: 11px; color: #374151;">
              <strong>Document Code:</strong> NUTECH-EXAM-${Date.now().toString().slice(-6)}<br/>
              <strong>Date:</strong> ${new Date().toLocaleDateString()}
            </div>
          </div>
          ${contentHtml}
          <div style="margin-top: 40px; display: flex; justify-content: space-between;">
            <div>
              <br/><br/>
              _______________________<br/>
              <b>Invigilator Signature</b><br/>
              ${teacherProfile.name}
            </div>
            <div style="text-align: right;">
              <br/><br/>
              _______________________<br/>
              <b>Controller of Examinations</b><br/>
              Official Registrar Seal
            </div>
          </div>
          <div class="footer">Generated via MenteX University ERP System • Confidential Academic Document</div>
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  const handleExportSchedulePdf = () => {
    const tableHtml = `
      <h3>Faculty Invigilation Duty Schedule</h3>
      <div class="header-info">
        <span><b>Faculty:</b> ${teacherProfile.name} (${teacherProfile.employeeId})</span>
        <span><b>Department:</b> ${teacherProfile.department}</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Course Code</th>
            <th>Exam Title</th>
            <th>Date & Time</th>
            <th>Shift</th>
            <th>Venue & Room</th>
            <th>Students</th>
          </tr>
        </thead>
        <tbody>
          ${filteredDuties.map(d => `
            <tr>
              <td><b>${d.courseCode}</b></td>
              <td>${d.examName}</td>
              <td>${d.date}<br/>${d.time}</td>
              <td>${d.shift}</td>
              <td><b>${d.room}</b> (${d.building})</td>
              <td>${d.studentsCount} Students</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    handlePrintDocument('Faculty Duty Schedule', tableHtml);
  };

  const handleExportAttendancePdf = () => {
    const tableHtml = `
      <h3>Official Examination Attendance Register — ${selectedRoom}</h3>
      <div class="header-info">
        <span><b>Supervisor:</b> ${teacherProfile.name}</span>
        <span><b>Room:</b> ${selectedRoom}</span>
        <span><b>Course:</b> Software Architecture & Design (SE-214)</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Candidate Name</th>
            <th>Roll Number</th>
            <th>Department</th>
            <th>Seat No</th>
            <th>Status</th>
            <th>Verified Time</th>
            <th>Candidate Signature</th>
          </tr>
        </thead>
        <tbody>
          ${candidates.map(c => `
            <tr>
              <td><b>${c.name}</b></td>
              <td>${c.rollNumber}</td>
              <td>${c.department}</td>
              <td><b>${c.seatNumber}</b></td>
              <td><b>${c.status}</b></td>
              <td>${c.verifiedAt || 'Pending'}</td>
              <td style="width: 120px;"></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    handlePrintDocument(`Candidate Attendance Register - ${selectedRoom}`, tableHtml);
  };

  const handleExportCsv = (filename: string, headers: string[], rows: string[][]) => {
    let csv = '\uFEFF' + headers.join(',') + '\n';
    rows.forEach(r => {
      csv += r.map(col => `"${col}"`).join(',') + '\n';
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
  };

  const unreadNotifCount = notifications.filter(n => !n.isRead).length;
  const unreadAnnounceCount = announcements.filter(a => !a.isRead).length;
  const totalUnread = unreadNotifCount + unreadAnnounceCount;

  // Live verified logs
  const verifiedLogs = getAttendanceLogs();

  return (
    <div className="space-y-6 animate-fade-in font-sans w-full max-w-full min-w-0 overflow-x-hidden pb-24">
      
      {/* Top Banner & Faculty Header — Sunrise + Fresh Mint enterprise styling */}
      <div className="bg-gradient-to-r from-[#047857] via-[#059669] to-[#0d9488] text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-emerald-400/20">
        
        {/* Soft Sunrise Decorative Glow Circle */}
        <div className="absolute -right-12 -top-12 w-80 h-80 bg-gradient-to-br from-[#FF7E5F]/30 to-[#FEB47B]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 w-full min-w-0">
          <div className="flex items-center gap-4 min-w-0 max-w-full">
            <div className="relative shrink-0">
              <img 
                src={teacherProfile.photoUrl} 
                alt={teacherProfile.name}
                className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover ring-4 ring-white/30 shadow-lg shrink-0" 
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-400 border-2 border-[#059669] rounded-full flex items-center justify-center shadow-xs" title="Faculty Active Status">
                <span className="w-2 h-2 bg-white rounded-full animate-ping" />
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-extrabold uppercase tracking-widest bg-white/20 backdrop-blur-md border border-white/30 px-3 py-0.5 rounded-full text-white shadow-xs">
                  Faculty Proctoring Portal
                </span>
                <span className="text-[10px] font-bold text-emerald-900 bg-[#DFF8EB] px-2.5 py-0.5 rounded-md flex items-center gap-1.5 border border-emerald-300 shadow-xs">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" /> Active Duty Session
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-black tracking-tight mt-1.5 font-sans text-white drop-shadow-xs truncate">
                Welcome, {teacherProfile.name}
              </h1>

              <p className="text-xs text-emerald-100 mt-1 font-semibold flex items-center gap-2 flex-wrap">
                <span>{teacherProfile.designation}</span>
                <span>•</span>
                <span>{teacherProfile.department}</span>
                <span>•</span>
                <span className="font-mono bg-emerald-900/40 px-2 py-0.5 rounded text-emerald-200">ID: {teacherProfile.employeeId}</span>
              </p>
            </div>
          </div>

          {/* Right Header Live Time & Quick Triggers Action Bar */}
          <div className="flex flex-wrap items-center justify-start xl:justify-end gap-2 sm:gap-2.5 w-full xl:w-auto min-w-0 max-w-full">
            
            {/* Live Time Digital Clock Widget */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-xl text-left font-mono text-white shadow-inner flex items-center gap-2.5 shrink-0 max-w-full">
              <Clock className="w-4 h-4 text-amber-300 shrink-0" />
              <div>
                <span className="text-[9px] uppercase font-sans font-extrabold text-emerald-200 block tracking-wider leading-none">System Time</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-black text-white leading-none">
                    {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                  <span className="text-[9px] font-sans text-emerald-100 font-medium">
                    {currentTime.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Emergency SOS Button */}
            <button
              onClick={() => setShowSosModal(true)}
              className="px-3 py-1.5 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-extrabold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-rose-900/30 cursor-pointer transition-all border border-rose-300/40 animate-pulse shrink-0 whitespace-nowrap"
            >
              <Siren className="w-3.5 h-3.5 text-white" />
              Emergency SOS
            </button>

            {/* Live Timer Button */}
            <button
              onClick={() => setActiveTab('timer')}
              className="px-2.5 py-1.5 bg-white/15 hover:bg-white/25 text-white font-extrabold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all border border-white/20 shrink-0 whitespace-nowrap"
            >
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              Live Timer
            </button>

            {/* AI Assistant Button */}
            <button
              onClick={() => setShowAiAssistantModal(true)}
              className="px-2.5 py-1.5 bg-white/15 hover:bg-white/25 text-white font-extrabold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all border border-white/20 shrink-0 whitespace-nowrap"
            >
              <Bot className="w-3.5 h-3.5 text-emerald-200" />
              AI Assistant
            </button>

            {/* Launch QR Scanner Button */}
            <button
              onClick={() => setShowScannerModal(true)}
              className="px-3 py-1.5 bg-gradient-to-r from-[#FF7E5F] to-[#FEB47B] hover:brightness-110 text-slate-900 font-extrabold rounded-xl text-xs flex items-center gap-1.5 shadow-md cursor-pointer transition-all border border-orange-200/50 shrink-0 whitespace-nowrap"
            >
              <Scan className="w-3.5 h-3.5 text-slate-900" />
              Launch QR Scanner
            </button>

            {/* Notification Button */}
            <button
              onClick={() => setActiveTab('notifications')}
              className="p-1.5 bg-white/15 hover:bg-white/25 text-white rounded-xl relative cursor-pointer transition-colors border border-white/20 shrink-0 flex items-center justify-center"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {totalUnread > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center ring-2 ring-emerald-800 shadow-xs">
                  {totalUnread}
                </span>
              )}
            </button>

          </div>
        </div>
      </div>

      {/* Primary Sub-Navigation Tab Bar — Fresh Mint & Sunrise Accent Pills */}
      <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl border border-emerald-100/60 dark:border-slate-800 shadow-sm overflow-x-auto scrollbar-none flex items-center gap-1.5 w-full max-w-full min-w-0">
        {[
          { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutGridIcon },
          { id: 'ai_assistant', label: 'AI Invigilator Assistant', icon: Bot },
          { id: 'timer', label: 'Live Exam Timer', icon: Clock },
          { id: 'schedule', label: 'Invigilation Duty', icon: Calendar },
          { id: 'timeline', label: 'Duty Timeline', icon: Clock },
          { id: 'duty_completion', label: 'Duty Completion Checklist', icon: CheckSquare },
          { id: 'room_map', label: 'Room & Seat Map', icon: MapPin },
          { id: 'verify_student', label: 'QR Seating Verification', icon: UserCheck },
          { id: 'attendance', label: 'Attendance Roster', icon: ClipboardList },
          { id: 'analytics', label: 'Post-Exam Analytics', icon: BarChart3 },
          { id: 'incidents', label: 'Incident Reporting', icon: AlertTriangle },
          { id: 'timetable', label: 'Timetable', icon: Clock },
          { id: 'reports', label: 'Document Center', icon: FileText },
          { id: 'announcements', label: `Announcements ${unreadAnnounceCount > 0 ? `(${unreadAnnounceCount})` : ''}`, icon: Bell },
          { id: 'notifications', label: `Notifications ${unreadNotifCount > 0 ? `(${unreadNotifCount})` : ''}`, icon: Bell },
          { id: 'profile', label: 'Faculty Profile', icon: User },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0 ${
                isActive 
                  ? 'bg-gradient-to-r from-[#059669] to-[#10B981] text-white shadow-md shadow-emerald-600/20' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-emerald-50/50 dark:hover:bg-slate-800 hover:text-emerald-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. OVERVIEW DASHBOARD TAB */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          
          {/* Quick Duty Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
            {[
              { label: "Today's Duties", value: "1 Duty", sub: "Active Room 402", color: "text-[#059669]", bg: "bg-[#DFF8EB]", border: "border-emerald-200" },
              { label: "Upcoming Duties", value: "3 Duties", sub: "Next on July 26", color: "text-amber-600", bg: "bg-amber-50 dark:bg-amber-950/30", border: "border-amber-200" },
              { label: "Total Assigned", value: "4 Duties", sub: "Terminal Semester", color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-950/30", border: "border-blue-200" },
              { label: "Completed Duties", value: "1 Duty", sub: "Verified & Filed", color: "text-emerald-700", bg: "bg-emerald-50 dark:bg-emerald-950/30", border: "border-emerald-200" },
              { label: "Pending Duties", value: "3 Duties", sub: "Awaiting Schedule", color: "text-orange-600", bg: "bg-orange-50 dark:bg-orange-950/30", border: "border-orange-200" },
            ].map((stat, i) => (
              <TiltCard key={i} className={`bg-white dark:bg-slate-900 p-4 rounded-2xl border ${stat.border} dark:border-slate-800 shadow-xs`}>
                <span className="text-[10px] font-extrabold uppercase text-gray-400 block tracking-wider">{stat.label}</span>
                <span className={`text-xl font-black mt-1 block ${stat.color}`}>{stat.value}</span>
                <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 block font-medium">{stat.sub}</span>
              </TiltCard>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            
            {/* Today's Invigilation Spotlight Card */}
            <div className="xl:col-span-2 space-y-6">
              
              <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-200 dark:border-emerald-900/50 shadow-md p-6 relative overflow-hidden">
                <div className="flex justify-between items-start gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="bg-[#DFF8EB] text-[#059669] font-extrabold text-[10px] uppercase px-2.5 py-0.5 rounded-full border border-[#B3E3CA]">
                        Active Today
                      </span>
                      <span className="bg-orange-100 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 font-bold text-[10px] px-2 py-0.5 rounded-md font-mono">
                        SE-214 • Morning Shift
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-gray-900 dark:text-white mt-2">
                      Software Architecture & Design
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-medium">
                      Department of Software Engineering • Semester 6 (Section A)
                    </p>
                  </div>

                  {/* Countdown Box */}
                  <div className="bg-gradient-to-r from-[#FF7E5F] to-[#FEB47B] text-slate-900 p-3 rounded-2xl text-center shadow-inner shrink-0 font-mono border border-orange-300/40">
                    <span className="text-[9px] uppercase tracking-wider text-slate-900 block font-sans font-black">Exam Starts In</span>
                    <div className="text-base font-black text-slate-900 mt-0.5">
                      {String(countdown.hours).padStart(2, '0')}:{String(countdown.minutes).padStart(2, '0')}:{String(countdown.seconds).padStart(2, '0')}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 py-4 text-xs">
                  <div className="space-y-1">
                    <span className="text-gray-400 font-medium block">Allocated Room</span>
                    <span className="font-extrabold text-gray-900 dark:text-white flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" /> Lecture Room 402
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-gray-400 font-medium block">Building & Floor</span>
                    <span className="font-extrabold text-gray-900 dark:text-white flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-emerald-600" /> Academic Block A (2nd Floor)
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-gray-400 font-medium block">Scheduled Hours</span>
                    <span className="font-extrabold text-gray-900 dark:text-white flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" /> 09:00 AM - 12:00 PM
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-gray-400 font-medium block">Expected Candidates</span>
                    <span className="font-extrabold text-gray-900 dark:text-white flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-emerald-600" /> 60 Supervised Seats
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex flex-wrap items-center gap-2.5">
                  <button 
                    onClick={() => setActiveTab('attendance')}
                    className="px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <ClipboardList className="w-4 h-4" />
                    Open Attendance Roster
                  </button>
                  <button 
                    onClick={() => setActiveTab('room_map')}
                    className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 text-gray-700 dark:text-gray-300 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    View Room Seat Grid
                  </button>
                  <button 
                    onClick={() => setSelectedDutyForSlip(dutiesList[0])}
                    className="px-4 py-2 bg-orange-50 dark:bg-orange-950/40 border border-orange-200 text-orange-800 dark:text-orange-300 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-orange-600" />
                    View Duty Slip
                  </button>
                  <button 
                    onClick={() => setActiveTab('incidents')}
                    className="px-4 py-2 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 hover:bg-rose-100 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer ml-auto"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    Report Incident
                  </button>
                </div>
              </TiltCard>

              {/* Admin Shared Publications Section */}
              <AdminSharedPublications teacher={activeTeacher} />

            </div>

            {/* Side Column: Announcements & Live Verification Audit */}
            <div className="space-y-5">
              
              {/* Controller Announcements Widget */}
              <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-extrabold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Bell className="w-4 h-4 text-orange-500" /> Official Circulars & Directives
                  </h3>
                  <button 
                    onClick={() => setActiveTab('announcements')}
                    className="text-[10px] font-bold text-emerald-600 hover:underline cursor-pointer"
                  >
                    View All ({announcements.length})
                  </button>
                </div>

                <div className="space-y-2.5">
                  {announcements.slice(0, 2).map(anc => (
                    <div key={anc.id} className="p-3 bg-emerald-50/40 dark:bg-slate-800/50 rounded-xl border border-emerald-100/80 dark:border-slate-700 space-y-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-extrabold text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full">{anc.category}</span>
                        <span className="text-gray-400">{anc.date}</span>
                      </div>
                      <h4 className="text-xs font-bold text-gray-900 dark:text-white">{anc.title}</h4>
                      <p className="text-[11px] text-gray-600 dark:text-gray-300 line-clamp-2">{anc.message}</p>
                    </div>
                  ))}
                </div>
              </TiltCard>

              {/* Live Verification Audit Log Widget */}
              <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-extrabold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-emerald-600" /> Live QR Verification Audit
                  </h3>
                  <span className="text-[10px] font-bold bg-[#DFF8EB] text-[#059669] px-2.5 py-0.5 rounded-full border border-[#B3E3CA]">
                    {verifiedLogs.length} Verified
                  </span>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1 text-xs">
                  {verifiedLogs.map(log => (
                    <div key={log.id} className="p-2.5 bg-gray-50 dark:bg-slate-800/50 rounded-xl flex justify-between items-center text-xs">
                      <div>
                        <span className="font-bold text-gray-900 dark:text-white block">{log.studentName}</span>
                        <span className="text-[10px] font-mono text-gray-400 block">{log.rollNumber} • {log.roomNumber}</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-[#DFF8EB] px-2 py-1 rounded">
                        {log.scannedAt.slice(-8)}
                      </span>
                    </div>
                  ))}
                </div>
              </TiltCard>

            </div>

          </div>

        </div>
      )}

      {/* 2. INVIGILATION DUTY TAB */}
      {activeTab === 'schedule' && (
        <div className="space-y-5">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-5">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                  Faculty Invigilation Duty Assignment Schedule
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Assigned proctoring shifts, room allocations, and terminal examination dates.</p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button 
                  onClick={handleExportSchedulePdf}
                  className="px-3.5 py-2 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Schedule / PDF
                </button>
                <button 
                  onClick={() => {
                    const headers = ['Course Code', 'Exam Title', 'Date', 'Time', 'Shift', 'Reporting Time', 'Room', 'Building', 'Floor', 'Batch', 'Section', 'Students', 'Capacity', 'Status'];
                    const rows = filteredDuties.map(d => [d.courseCode, d.examName, d.date, d.time, d.shift, d.reportingTime, d.room, d.building, d.floor, d.batch, d.section, String(d.studentsCount), String(d.capacity), d.status]);
                    handleExportCsv('Invigilation_Duty_Schedule.csv', headers, rows);
                  }}
                  className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" /> Export Excel
                </button>
              </div>
            </div>

            {/* Filter controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-gray-50 dark:bg-slate-800/40 p-3.5 rounded-2xl border border-gray-100 dark:border-slate-800">
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Search Exam / Room</label>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-400" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search course or room..."
                    className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-medium text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Filter Department</label>
                <select 
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-medium text-gray-900 dark:text-white"
                >
                  <option value="All">All Departments</option>
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Filter Shift</label>
                <select 
                  value={filterShift}
                  onChange={(e) => setFilterShift(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-medium text-gray-900 dark:text-white"
                >
                  <option value="All">All Shifts</option>
                  <option value="Morning Shift">Morning Shift</option>
                  <option value="Evening Shift">Evening Shift</option>
                </select>
              </div>

              <div className="flex items-end">
                <button 
                  onClick={() => { setSearchQuery(''); setFilterDepartment('All'); setFilterShift('All'); }}
                  className="w-full py-1.5 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 text-gray-700 dark:text-gray-200 text-xs font-bold rounded-xl cursor-pointer flex items-center justify-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Reset Filters
                </button>
              </div>
            </div>

            {/* Schedule Table View with All Required Fields */}
            <div className="overflow-x-auto max-w-full min-w-0 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 dark:bg-slate-800/40 text-[10px] font-bold uppercase text-gray-400 border-b border-gray-100 dark:border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Course</th>
                    <th className="px-4 py-3">Exam Title & Dept</th>
                    <th className="px-4 py-3">Date & Shift Hours</th>
                    <th className="px-4 py-3">Reporting Time</th>
                    <th className="px-4 py-3">Venue Location</th>
                    <th className="px-4 py-3">Batch & Section</th>
                    <th className="px-4 py-3">Capacity</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800 text-xs">
                  {filteredDuties.map((duty) => (
                    <tr key={duty.id} className="hover:bg-emerald-50/30 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="px-4 py-3.5 font-mono font-extrabold text-[#059669]">
                        {duty.courseCode}
                      </td>
                      <td className="px-4 py-3.5 font-bold text-gray-900 dark:text-white">
                        {duty.examName}
                        <span className="block text-[10px] text-gray-400 font-normal">{duty.department}</span>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-gray-700 dark:text-gray-300">
                        {duty.date}
                        <span className="block text-[10px] text-gray-400 font-mono">{duty.time}</span>
                      </td>
                      <td className="px-4 py-3.5 font-bold text-orange-700 bg-orange-50 dark:bg-orange-950/40 px-2 py-1 rounded-lg text-[11px]">
                        {duty.reportingTime}
                      </td>
                      <td className="px-4 py-3.5 font-bold text-gray-800 dark:text-gray-200">
                        {duty.room}
                        <span className="block text-[10px] text-gray-400 font-normal">{duty.building} ({duty.floor})</span>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-gray-700 dark:text-gray-300">
                        Batch {duty.batch}
                        <span className="block text-[10px] text-emerald-600 font-bold">{duty.section}</span>
                      </td>
                      <td className="px-4 py-3.5 font-bold text-gray-700 dark:text-gray-300">
                        {duty.studentsCount} / {duty.capacity} Seats
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`px-2.5 py-0.5 text-[10px] font-extrabold rounded-full ${
                          duty.status === 'Active Today'
                            ? 'bg-[#DFF8EB] text-[#059669] border border-[#B3E3CA]'
                            : duty.status === 'Completed'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {duty.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right space-x-1 whitespace-nowrap">
                        <button 
                          onClick={() => setSelectedDutyForSlip(duty)}
                          className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950/50 text-[#059669] font-bold rounded-lg text-[11px] hover:bg-emerald-200 cursor-pointer"
                          title="View Duty Slip"
                        >
                          Duty Slip
                        </button>
                        <button 
                          onClick={() => setSelectedDutyForShare(duty)}
                          className="px-2.5 py-1 bg-orange-100 text-orange-800 font-bold rounded-lg text-[11px] hover:bg-orange-200 cursor-pointer"
                          title="Share Duty Details"
                        >
                          Share
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </TiltCard>
        </div>
      )}

      {/* 2.5 EXAM DUTY TIMELINE TAB (Feature 5) */}
      {activeTab === 'timeline' && (
        <div className="space-y-5">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-6">
            
            {/* Header & Status Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-600 bg-emerald-100 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-300 dark:border-emerald-800">
                  Live Invigilation Duty Timeline
                </span>
                <h2 className="text-xl font-black text-gray-900 dark:text-white mt-1.5 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-600" />
                  Software Architecture & Design (SE-214)
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Academic Block A • 2nd Floor • Lecture Room 402 • Morning Shift (09:00 AM - 12:00 PM)
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-emerald-50 dark:bg-emerald-950/40 p-3 rounded-2xl border border-emerald-200/60 text-right">
                  <span className="text-[10px] font-extrabold text-emerald-800 dark:text-emerald-400 uppercase block">Remaining Duty Time</span>
                  <span className="text-base font-black font-mono text-emerald-700 dark:text-emerald-300">
                    0{countdown.hours}h {countdown.minutes < 10 ? `0${countdown.minutes}` : countdown.minutes}m {countdown.seconds < 10 ? `0${countdown.seconds}` : countdown.seconds}s
                  </span>
                </div>
              </div>
            </div>

            {/* Duty Progress Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/20 rounded-2xl border border-emerald-100 dark:border-emerald-900/50 space-y-1">
                <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400 uppercase">Overall Progress</span>
                <div className="flex justify-between items-baseline">
                  <span className="text-2xl font-black text-emerald-900 dark:text-emerald-200">
                    {Math.round((timelineTasks.filter(t => t.completed).length / timelineTasks.length) * 100)}%
                  </span>
                  <span className="text-xs text-emerald-700 font-bold">
                    {timelineTasks.filter(t => t.completed).length} / {timelineTasks.length} Completed
                  </span>
                </div>
                <div className="w-full bg-emerald-200/60 dark:bg-emerald-900 h-2 rounded-full overflow-hidden mt-2">
                  <div 
                    className="bg-emerald-600 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${(timelineTasks.filter(t => t.completed).length / timelineTasks.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="p-4 bg-amber-50/70 dark:bg-amber-950/20 rounded-2xl border border-amber-200/60 dark:border-amber-900/40 space-y-1">
                <span className="text-[10px] font-bold text-amber-800 dark:text-amber-400 uppercase">Current Active Step</span>
                <p className="text-sm font-extrabold text-amber-950 dark:text-amber-200 truncate">
                  {timelineTasks.find(t => t.active)?.title || 'All Milestones Completed'}
                </p>
                <p className="text-[11px] text-amber-700/80 dark:text-amber-400 truncate">
                  {timelineTasks.find(t => t.active)?.desc || 'Ready to seal envelopes'}
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-1">
                <span className="text-[10px] font-bold text-gray-500 uppercase">Task Reminders</span>
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200">
                  🔔 15 min reminder: Collect answer sheets at 12:00 PM in strict numerical roll call order.
                </p>
              </div>
            </div>

            {/* Interactive Timeline Checkpoints */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-emerald-600" /> Duty Milestone Sequence Checklist
              </h3>

              <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-emerald-200 dark:before:bg-emerald-900">
                {timelineTasks.map((task, idx) => (
                  <div 
                    key={task.id}
                    className={`relative p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      task.completed 
                        ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-900/40' 
                        : task.active 
                        ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 ring-2 ring-amber-400/30' 
                        : 'bg-gray-50/60 dark:bg-slate-800/40 border-gray-200/80 dark:border-slate-800 opacity-75'
                    }`}
                  >
                    {/* Dot Indicator on line */}
                    <div className={`absolute -left-6 top-5 w-3 h-3 rounded-full ring-4 ${
                      task.completed 
                        ? 'bg-emerald-600 ring-emerald-100 dark:ring-emerald-950' 
                        : task.active 
                        ? 'bg-amber-500 ring-amber-100 dark:ring-amber-950 animate-ping' 
                        : 'bg-gray-300 dark:bg-slate-700 ring-gray-100 dark:ring-slate-900'
                    }`} />

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded-md">
                          {task.time}
                        </span>
                        {task.active && (
                          <span className="text-[10px] font-black text-amber-800 bg-amber-200 px-2 py-0.5 rounded-full uppercase">
                            Current Task
                          </span>
                        )}
                        {task.completed && (
                          <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Done
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-extrabold text-gray-900 dark:text-white">{task.title}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{task.desc}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setTimelineTasks(prev => prev.map(t => {
                          if (t.id === task.id) {
                            return { ...t, completed: !t.completed };
                          }
                          return t;
                        }));
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                        task.completed
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-200 hover:border-emerald-500'
                      }`}
                    >
                      {task.completed ? '✓ Completed' : 'Mark Complete'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </TiltCard>
        </div>
      )}

      {/* 2.5 SMART EXAM DUTY COMPLETION & CHECKLIST TAB */}
      {activeTab === 'duty_completion' && (
        <div className="space-y-6">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-6">
            
            {/* Header & Duty Context Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-300 bg-amber-100/80 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300/80 dark:border-amber-800 flex items-center gap-1.5 w-fit">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                  Smart Invigilation Duty Completion & Final Handover Desk
                </span>
                <h2 className="text-xl font-black text-gray-900 dark:text-white mt-1.5 flex items-center gap-2">
                  <CheckSquare className="w-6 h-6 text-emerald-600" />
                  Software Architecture & Design (SE-214)
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Academic Block A • 2nd Floor • Lecture Room 402 • Morning Shift (09:00 AM - 12:00 PM) • July 24, 2026
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {dutyCompletedSuccess ? (
                  <div className="bg-emerald-500 text-white px-4 py-2.5 rounded-2xl shadow-md flex items-center gap-2 text-xs font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Duty Completed & Submitted</span>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setSmartChecklist(prev => prev.map(item => ({ ...item, completed: true })));
                      setCollectedAnswerSheetsInput((candidates.filter(c => c.status === 'Present' || c.status === 'Late').length).toString());
                    }}
                    className="px-3.5 py-2 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4 text-emerald-600" />
                    Check All Mandatory Items
                  </button>
                )}
                <button
                  onClick={() => setShowDutyReportModal(true)}
                  className="px-3.5 py-2 bg-slate-900 dark:bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  View Completion Report
                </button>
              </div>
            </div>

            {/* Success Banner if Completed */}
            {dutyCompletedSuccess && (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-500/40 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-emerald-900 dark:text-emerald-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black flex items-center gap-2">
                      ✅ Duty Completed Successfully
                      <span className="text-[10px] font-mono bg-emerald-200 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 px-2 py-0.5 rounded-md font-bold">
                        TIMESTAMP: {completionTimestamp}
                      </span>
                    </h4>
                    <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5">
                      Audit log updated • Secure hash generated: <code className="font-mono font-bold bg-emerald-100 dark:bg-emerald-950 px-1.5 py-0.5 rounded">{signatureHash}</code>
                      {adminNotificationSent && ' • Administrator notified immediately'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowDutyReportModal(true)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl shadow-md transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" /> Export / Print Report
                </button>
              </div>
            )}

            {/* Error / Warning Alert */}
            {completionErrorMsg && (
              <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 rounded-2xl flex items-center gap-3 text-rose-800 dark:text-rose-200 text-xs font-bold">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span className="flex-1">{completionErrorMsg}</span>
                <button onClick={() => setCompletionErrorMsg(null)} className="text-rose-400 hover:text-rose-600"><X className="w-4 h-4" /></button>
              </div>
            )}

            {/* Progress Bar & Automatic Verification Matrix Cards */}
            <div className="space-y-4">
              {/* Animated Progress Bar */}
              <div className="bg-gradient-to-r from-slate-50 to-emerald-50/50 dark:from-slate-900 dark:to-slate-800 p-4 rounded-2xl border border-emerald-100 dark:border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs font-black">
                  <span className="text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Mandatory Duty Checklist Completion
                  </span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">
                    {smartChecklist.filter(i => i.completed).length} / {smartChecklist.length} Items Verified ({Math.round((smartChecklist.filter(i => i.completed).length / smartChecklist.length) * 100)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-slate-700 h-3 rounded-full overflow-hidden p-0.5">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500 h-full rounded-full transition-all duration-500 shadow-sm"
                    style={{ width: `${Math.round((smartChecklist.filter(i => i.completed).length / smartChecklist.length) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Automatic Verification Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                
                {/* Auto Check 1: Attendance */}
                <div className="p-3.5 bg-white dark:bg-slate-800/80 rounded-2xl border border-emerald-100 dark:border-slate-700/80 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-gray-400">1. Student Attendance</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="text-sm font-black text-gray-900 dark:text-white">
                    {candidates.filter(c => c.status === 'Present' || c.status === 'Late').length} Present / {candidates.filter(c => c.status === 'Absent').length} Absent
                  </div>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                    ✓ Roll call finalized ({candidates.length} candidates)
                  </p>
                </div>

                {/* Auto Check 2: QR Verification */}
                <div className="p-3.5 bg-white dark:bg-slate-800/80 rounded-2xl border border-emerald-100 dark:border-slate-700/80 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-gray-400">2. QR Verification</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="text-sm font-black text-gray-900 dark:text-white">
                    {candidates.filter(c => c.verifiedAt && c.verifiedAt !== '').length} Cards Scanned
                  </div>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                    ✓ Digital QR clearance complete
                  </p>
                </div>

                {/* Auto Check 3: Answer Sheet Count */}
                <div className={`p-3.5 rounded-2xl border shadow-2xs space-y-1.5 ${
                  Number(collectedAnswerSheetsInput) === candidates.filter(c => c.status === 'Present' || c.status === 'Late').length
                    ? 'bg-white dark:bg-slate-800/80 border-emerald-100 dark:border-slate-700/80'
                    : 'bg-rose-50/70 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-gray-400">3. Answer Sheets</span>
                    {Number(collectedAnswerSheetsInput) === candidates.filter(c => c.status === 'Present' || c.status === 'Late').length ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-rose-500" />
                    )}
                  </div>
                  <div className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-1.5">
                    <span>{collectedAnswerSheetsInput || '0'} Collected</span>
                    <span className="text-xs font-normal text-gray-400">(Expected {candidates.filter(c => c.status === 'Present' || c.status === 'Late').length})</span>
                  </div>
                  {Number(collectedAnswerSheetsInput) === candidates.filter(c => c.status === 'Present' || c.status === 'Late').length ? (
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                      ✓ 100% Reconciled with Present Students
                    </p>
                  ) : (
                    <div className="flex items-center justify-between gap-1 pt-0.5">
                      <p className="text-[10px] text-rose-600 dark:text-rose-400 font-bold">
                        ⚠️ Mismatch with Present Count
                      </p>
                      <button
                        type="button"
                        onClick={() => setCollectedAnswerSheetsInput((candidates.filter(c => c.status === 'Present' || c.status === 'Late').length).toString())}
                        className="text-[10px] font-bold text-rose-700 underline hover:text-rose-900 cursor-pointer"
                      >
                        Auto-Fix
                      </button>
                    </div>
                  )}
                </div>

                {/* Auto Check 4: Incidents */}
                <div className="p-3.5 bg-white dark:bg-slate-800/80 rounded-2xl border border-emerald-100 dark:border-slate-700/80 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-gray-400">4. Incidents & Reports</span>
                    <AlertCircle className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-sm font-black text-gray-900 dark:text-white">
                    1 Incident Logged
                  </div>
                  <p className="text-[11px] text-amber-700 dark:text-amber-400 font-medium">
                    1 Cheating case recorded (FA23-BCS-036)
                  </p>
                </div>

              </div>
            </div>

            {/* Smart Duty Checklist Items (20 Mandatory / Verified Tasks) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-slate-800">
                <h3 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-emerald-600" />
                  Mandatory Examination Duty Checklist (20 Items)
                </h3>
                <span className="text-[11px] text-gray-400">
                  Click checkboxes to verify each completed task
                </span>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
                {smartChecklist.map((item, idx) => {
                  const isChecked = item.completed;
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        setSmartChecklist(prev => prev.map(i => i.id === item.id ? { ...i, completed: !i.completed } : i));
                      }}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isChecked 
                          ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-800/60 text-gray-900 dark:text-white' 
                          : 'bg-white dark:bg-slate-800 border-amber-200/80 dark:border-amber-900/60 text-gray-600 dark:text-gray-300 hover:border-emerald-400'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all shrink-0 ${
                          isChecked ? 'bg-emerald-600 text-white' : 'border-2 border-amber-400 dark:border-amber-600 bg-white dark:bg-slate-900'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-gray-400 font-mono">#{idx + 1}</span>
                            <span className="text-xs font-bold">{item.text}</span>
                          </div>
                          <span className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider block mt-0.5">
                            {item.category} {item.required ? '• Mandatory' : '• Conditional'}
                          </span>
                        </div>
                      </div>

                      <div>
                        {isChecked ? (
                          <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-md flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Done
                          </span>
                        ) : (
                          <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded-md flex items-center gap-1">
                            <Clock className="w-3 h-3 text-amber-600" /> Pending
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reconciliation Inputs & Digital Signature Box */}
            <div className="p-5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-4">
              <h3 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-emerald-600" />
                Final Paper Collection & Digital Signature Verification
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Collected Answer Sheets Input */}
                <div>
                  <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                    Total Collected Answer Sheets Count <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={collectedAnswerSheetsInput}
                      onChange={(e) => setCollectedAnswerSheetsInput(e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-extrabold transition-all ${
                        Number(collectedAnswerSheetsInput) === candidates.filter(c => c.status === 'Present' || c.status === 'Late').length
                          ? 'bg-white dark:bg-slate-900 border-emerald-400 text-emerald-800 dark:text-emerald-300'
                          : 'bg-rose-50 dark:bg-rose-950/60 border-rose-400 text-rose-800 dark:text-rose-200'
                      }`}
                      placeholder="Enter count..."
                    />
                    <button
                      type="button"
                      onClick={() => setCollectedAnswerSheetsInput((candidates.filter(c => c.status === 'Present' || c.status === 'Late').length).toString())}
                      className="absolute right-2 top-2 px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold rounded-lg hover:bg-emerald-200 cursor-pointer"
                    >
                      Match Present ({candidates.filter(c => c.status === 'Present' || c.status === 'Late').length})
                    </button>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Must equal total present students ({candidates.filter(c => c.status === 'Present' || c.status === 'Late').length}).
                  </p>
                </div>

                {/* Digital Signature Mode & Field */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                      Teacher Digital Signature <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex gap-1 text-[10px] font-bold">
                      <button
                        type="button"
                        onClick={() => setSignatureMode('typed')}
                        className={`px-2 py-0.5 rounded-md ${signatureMode === 'typed' ? 'bg-emerald-600 text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-600'}`}
                      >
                        Typed
                      </button>
                      <button
                        type="button"
                        onClick={() => setSignatureMode('drawn')}
                        className={`px-2 py-0.5 rounded-md ${signatureMode === 'drawn' ? 'bg-emerald-600 text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-600'}`}
                      >
                        Stylized Pad
                      </button>
                    </div>
                  </div>

                  {signatureMode === 'typed' ? (
                    <input
                      type="text"
                      value={digitalSignatureInput}
                      onChange={(e) => setDigitalSignatureInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-emerald-400 rounded-xl text-sm font-serif italic text-emerald-900 dark:text-emerald-200 tracking-wider font-extrabold"
                      placeholder="Type official full name signature..."
                    />
                  ) : (
                    <div className="w-full p-2.5 bg-white dark:bg-slate-900 border border-emerald-400 rounded-xl flex items-center justify-between">
                      <span className="font-serif italic text-lg text-emerald-800 dark:text-emerald-200 font-black tracking-widest">
                        {digitalSignatureInput || 'Dr. M. Asif'}
                      </span>
                      <span className="text-[9px] font-mono text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-1 rounded border border-emerald-200 font-bold">
                        VERIFIED DRAWN SIGNATURE
                      </span>
                    </div>
                  )}
                  <p className="text-[10px] text-gray-400 mt-1">
                    Generates cryptographic verification hash token upon submission.
                  </p>
                </div>

              </div>

              {/* Handover & Completion Notes */}
              <div>
                <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                  Handover & Incident Notes for Controller Desk
                </label>
                <textarea
                  rows={2}
                  value={dutyCompletionNotes}
                  onChange={(e) => setDutyCompletionNotes(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-xs text-gray-800 dark:text-gray-200"
                  placeholder="Additional remarks regarding envelopes, seals, or incidents..."
                />
              </div>

              {/* Terms Checkbox & Final Submission Button */}
              <div className="pt-2 border-t border-gray-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="terms_certify"
                    checked={true}
                    readOnly
                    className="w-4 h-4 text-emerald-600 rounded cursor-pointer"
                  />
                  <label htmlFor="terms_certify" className="text-[11px] text-gray-600 dark:text-gray-300 font-medium cursor-pointer">
                    I hereby certify under university examination regulations that all answer scripts, roll lists, and incidents are 100% reconciled.
                  </label>
                </div>

                <button
                  type="button"
                  disabled={dutyCompletedSuccess}
                  onClick={handleCompleteDutySubmit}
                  className={`px-6 py-3 rounded-2xl text-xs font-black shadow-lg transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                    dutyCompletedSuccess
                      ? 'bg-gray-300 dark:bg-slate-700 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-emerald-600/30'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5" />
                  {dutyCompletedSuccess ? 'Duty Handover Completed' : 'Complete Duty & Submit Report'}
                </button>
              </div>

            </div>

          </TiltCard>
        </div>
      )}

      {/* 3. EXAM ROOM & SEAT MAP TAB (Feature 1) */}
      {activeTab === 'room_map' && (
        <div className="space-y-5">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-5">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                  Interactive Seating Allocation Grid
                </span>
                <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2 mt-1">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  {selectedRoom} Seating Plan
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Interactive bench coordinates, seat occupancy counts, and real-time candidate locator.</p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {/* Zoom Level Controls */}
                <div className="flex items-center bg-gray-100 dark:bg-slate-800 p-1 rounded-xl gap-1">
                  <button 
                    onClick={() => setZoomLevel(prev => Math.max(0.8, prev - 0.1))} 
                    className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-gray-700 dark:text-gray-200"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] font-mono font-bold px-1.5 text-gray-700 dark:text-gray-300">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button 
                    onClick={() => setZoomLevel(prev => Math.min(1.5, prev + 0.1))} 
                    className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-gray-700 dark:text-gray-200"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => setZoomLevel(1.0)} 
                    className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-gray-500"
                    title="Reset Zoom"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <select 
                  value={selectedRoom}
                  onChange={(e) => setSelectedRoom(e.target.value)}
                  className="px-3.5 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold text-gray-900 dark:text-white cursor-pointer"
                >
                  <option value="Lecture Room 402">Lecture Room 402 (Active)</option>
                  <option value="Examination Hall A">Examination Hall A</option>
                  <option value="Lecture Room 301">Lecture Room 301</option>
                  <option value="Lab 204">Lab 204</option>
                </select>
                <button 
                  onClick={() => handlePrintDocument(`Seating Plan - ${selectedRoom}`, '<h3>Interactive Seating Matrix</h3>')}
                  className="px-3.5 py-2 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Seat Map
                </button>
              </div>
            </div>

            {/* Room Details & Occupancy Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 p-4 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl text-xs">
              <div>
                <span className="text-[10px] font-extrabold text-gray-400 uppercase block">Academic Block</span>
                <span className="font-extrabold text-gray-900 dark:text-white block mt-0.5">Academic Block A</span>
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-gray-400 uppercase block">Floor Number</span>
                <span className="font-extrabold text-gray-900 dark:text-white block mt-0.5">2nd Floor</span>
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-gray-400 uppercase block">Room Number</span>
                <span className="font-extrabold text-[#059669] text-sm block mt-0.5">{selectedRoom}</span>
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-gray-400 uppercase block">Room Capacity</span>
                <span className="font-bold text-gray-800 dark:text-gray-200 block mt-0.5">75 Seats</span>
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-gray-400 uppercase block">Exam Shift</span>
                <span className="font-bold text-emerald-800 dark:text-emerald-400 block mt-0.5">Morning Shift</span>
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-gray-400 uppercase block">Total Students</span>
                <span className="font-bold text-gray-800 dark:text-gray-200 block mt-0.5">{candidates.length} Students</span>
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-gray-400 uppercase block">Occupancy Rate</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400 block mt-0.5">
                  {Math.round((candidates.filter(c => c.status === 'Present').length / candidates.length) * 100)}% Present
                </span>
              </div>
            </div>

            {/* Seat Map Visual Grid & Student Side Search */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 pt-2">
              
              <div className="xl:col-span-2 space-y-3 overflow-x-auto max-w-full min-w-0">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-gray-900 dark:text-white flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-emerald-600" /> Bench Seating Matrix (6 Columns x 5 Rows)
                  </span>
                  <div className="flex items-center gap-2 text-[10px] flex-wrap font-bold">
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-emerald-500 rounded-sm" /> Present</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-rose-500 rounded-sm" /> Absent</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-amber-500 rounded-sm" /> Late</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-blue-500 rounded-sm" /> Medical</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-purple-500 rounded-sm" /> Misconduct</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-gray-300 dark:bg-slate-700 rounded-sm" /> Vacant</span>
                  </div>
                </div>

                {/* Podium Stage Bar */}
                <div className="w-full py-2 bg-slate-800 text-white rounded-xl text-center text-[10px] font-black uppercase tracking-widest shadow-inner">
                  Invigilator Podium / Examination Stage Front
                </div>

                {/* Seating Grid Container with Zoom Transform */}
                <div 
                  className="transition-transform duration-200 origin-top-left"
                  style={{ transform: `scale(${zoomLevel})` }}
                >
                  <div className="grid grid-cols-6 gap-2.5 pt-1 min-w-[500px]">
                    {candidates.map((cand, idx) => {
                      const isMatched = seatSearchQuery.trim() !== '' && (
                        cand.name.toLowerCase().includes(seatSearchQuery.toLowerCase()) ||
                        cand.rollNumber.toLowerCase().includes(seatSearchQuery.toLowerCase()) ||
                        cand.seatNumber.toLowerCase().includes(seatSearchQuery.toLowerCase())
                      );

                      return (
                        <div 
                          key={cand.id}
                          onClick={() => setSelectedSeatStudent(cand)}
                          className={`p-2.5 rounded-xl border transition-all text-center space-y-1 cursor-pointer ${
                            isMatched 
                              ? 'ring-4 ring-orange-500 bg-orange-100 scale-105 z-10'
                              : cand.status === 'Present'
                              ? 'bg-[#DFF8EB] border-emerald-300 text-emerald-950 hover:scale-102'
                              : cand.status === 'Absent'
                              ? 'bg-rose-50 border-rose-300 text-rose-950 hover:scale-102'
                              : cand.status === 'Late'
                              ? 'bg-amber-50 border-amber-300 text-amber-950 hover:scale-102'
                              : cand.status === 'Medical Leave'
                              ? 'bg-blue-50 border-blue-300 text-blue-950 hover:scale-102'
                              : cand.status === 'Misconduct'
                              ? 'bg-purple-50 border-purple-300 text-purple-950 hover:scale-102'
                              : 'bg-gray-100 border-gray-300 text-gray-700 dark:bg-slate-800 dark:border-slate-700 hover:scale-102'
                          }`}
                          title={`Click to view candidate details for ${cand.seatNumber}`}
                        >
                          <div className="flex justify-between items-center text-[9px] font-mono font-bold opacity-80">
                            <span>{cand.seatNumber}</span>
                            <span className="uppercase">{cand.status === 'Vacant' ? 'V' : cand.status[0]}</span>
                          </div>
                          <div className="font-extrabold text-[11px] truncate">{cand.name}</div>
                          <div className="text-[9px] font-mono opacity-80 truncate">{cand.rollNumber}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Candidate Side Search & Inspector Drawer */}
              <div className="bg-gray-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-gray-100 dark:border-slate-800 space-y-4">
                <div>
                  <h3 className="text-xs font-extrabold uppercase text-gray-900 dark:text-white">Find Candidate in Seat Map</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">Filter seat position by roll number, name, or bench label.</p>
                  <div className="relative mt-2">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-400" />
                    <input 
                      type="text" 
                      value={seatSearchQuery}
                      onChange={(e) => setSeatSearchQuery(e.target.value)}
                      placeholder="e.g. FA23-BSE-001 or Bench A-01..."
                      className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                    />
                  </div>
                </div>

                {selectedSeatStudent ? (
                  <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-emerald-200 text-xs space-y-2.5 shadow-xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-bold text-emerald-600 uppercase">Selected Seat Detail</span>
                        <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">{selectedSeatStudent.name}</h4>
                      </div>
                      <button onClick={() => setSelectedSeatStudent(null)} className="text-gray-400 hover:text-gray-600"><X className="w-4 h-4" /></button>
                    </div>
                    
                    <div className="space-y-1 text-[11px] border-t border-b border-gray-100 dark:border-slate-800 py-2">
                      <p className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">{selectedSeatStudent.rollNumber}</p>
                      <p className="text-gray-600 dark:text-gray-300"><strong>Dept:</strong> {selectedSeatStudent.department}</p>
                      <p className="text-gray-600 dark:text-gray-300"><strong>Semester:</strong> {selectedSeatStudent.semester} • <strong>Section:</strong> {selectedSeatStudent.section}</p>
                      <p className="text-gray-600 dark:text-gray-300"><strong>Batch:</strong> {selectedSeatStudent.batch}</p>
                      <p className="text-gray-600 dark:text-gray-300"><strong>Allocated Bench:</strong> <span className="text-emerald-700 font-bold">{selectedSeatStudent.seatNumber}</span></p>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1">Quick Attendance Toggle</span>
                      <div className="flex gap-1 flex-wrap">
                        {(['Present', 'Absent', 'Late', 'Medical Leave', 'Vacant'] as const).map(st => (
                          <button
                            key={st}
                            onClick={() => {
                              setCandidates(prev => prev.map(c => c.id === selectedSeatStudent.id ? { ...c, status: st } : c));
                              setSelectedSeatStudent(prev => prev ? { ...prev, status: st } : null);
                            }}
                            className={`px-2 py-1 text-[10px] font-bold rounded-lg cursor-pointer ${
                              selectedSeatStudent.status === st 
                                ? 'bg-emerald-600 text-white' 
                                : 'bg-gray-100 dark:bg-slate-800 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-gray-400 bg-white dark:bg-slate-900 rounded-xl">
                    Click any bench coordinate in the map grid to inspect student metadata and toggle status.
                  </div>
                )}
              </div>

            </div>

          </TiltCard>
        </div>
      )}

      {/* 4. STUDENT QR VERIFICATION TAB (Feature 2) */}
      {activeTab === 'verify_student' && (
        <div className="space-y-5">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-5">
            
            <div className="pb-4 border-b border-gray-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                  Instant Admit Clearance Desk
                </span>
                <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2 mt-1">
                  <UserCheck className="w-5 h-5 text-emerald-600" />
                  Candidate Identity & Admit Card Verification
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Scan candidate QR barcode or enter roll number to verify exam hall clearance & seat allocation.</p>
              </div>

              <button
                onClick={() => setShowScannerModal(true)}
                className="px-4 py-2.5 bg-gradient-to-r from-[#FF7E5F] to-[#FEB47B] hover:brightness-110 text-slate-900 font-extrabold rounded-xl text-xs flex items-center gap-2 shadow-md cursor-pointer shrink-0"
              >
                <Scan className="w-4 h-4 text-slate-900" /> Launch Camera Scanner
              </button>
            </div>

            {/* Test Simulation Mode & Manual Search */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold uppercase text-gray-400 block">Search Candidate Roll Number / Admit Token</label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
                  <input 
                    type="text" 
                    value={verifySearch}
                    onChange={(e) => {
                      setVerifySearch(e.target.value);
                      setVerificationErrorReason(null);
                    }}
                    placeholder="Enter Roll No (e.g. FA23-BSE-001) or Name..."
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase text-gray-400 block">Simulate Verification Failure Cases</label>
                <select 
                  onChange={(e) => {
                    if (e.target.value === 'NONE') setVerificationErrorReason(null);
                    else setVerificationErrorReason(e.target.value);
                  }}
                  className="w-full px-3 py-2 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 text-rose-900 dark:text-rose-200 rounded-xl text-xs font-bold cursor-pointer"
                >
                  <option value="NONE">✅ Valid Verification Clearance Mode</option>
                  <option value="Wrong Room Assigned — Candidate belong to Examination Hall B">❌ Wrong Room Assigned (Hall B)</option>
                  <option value="Disqualified — Outstanding Tuition Fee Dues ($450 Pending)">❌ Disqualified (Tuition Dues Pending)</option>
                  <option value="Token Expired — Invalid Barcode Signature">❌ Token Expired / Invalid Barcode</option>
                </select>
              </div>
            </div>

            {/* Verification Failure Error Card */}
            {verificationErrorReason && (
              <div className="p-5 bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-400 dark:border-rose-800 rounded-2xl flex items-start gap-4 text-rose-950 dark:text-rose-200 shadow-sm">
                <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <strong className="block text-base font-black">Verification Failed & Clearance Rejected!</strong>
                  <p className="text-xs font-bold">{verificationErrorReason}</p>
                  <p className="text-[11px] text-rose-700 dark:text-rose-300">
                    Candidate entry prohibited. Please direct student to Controller Desk or Academic Office for clearance resolve.
                  </p>
                </div>
              </div>
            )}

            {/* Duplicate Check-In Detector Warning */}
            {duplicateScanLog && !verificationErrorReason && (
              <div className="p-4 bg-amber-50 border-2 border-amber-400 rounded-2xl flex items-center gap-3 text-amber-900 text-xs">
                <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
                <div>
                  <strong className="block text-sm font-black">Duplicate Check-In Detected!</strong>
                  <span>This student token was already verified at <strong>{duplicateScanLog.scannedAt}</strong> by gate supervisor.</span>
                </div>
              </div>
            )}

            {/* Verification Success Result Card */}
            {searchedStudent && !verificationErrorReason ? (
              <div className="p-5 bg-emerald-50/70 dark:bg-slate-800/80 border-2 border-emerald-300 dark:border-slate-700 rounded-2xl flex flex-col xl:flex-row items-center justify-between gap-6 shadow-xs">
                <div className="flex items-center gap-4">
                  <img 
                    src={(searchedStudent as any).avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200'}
                    alt={searchedStudent.name}
                    className="w-20 h-20 rounded-2xl object-cover ring-2 ring-emerald-500/40 shrink-0"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase bg-emerald-200 text-emerald-950 px-2.5 py-0.5 rounded-full">
                      ✓ Verified Admit Card Clearance
                    </span>
                    <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">{searchedStudent.name}</h3>
                    <p className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">{searchedStudent.rollNumber}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      {searchedStudent.department} • Semester {(searchedStudent as any).semester || 6} ({(searchedStudent as any).section || 'Section A'})
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-200 dark:border-slate-700 w-full lg:w-auto">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold uppercase">Exam Course</span>
                    <span className="font-extrabold text-gray-800 dark:text-gray-200">SE-214 Architecture</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold uppercase">Room & Seat</span>
                    <span className="font-extrabold text-emerald-700">LR-402 ({searchedStudent.seatNumber || 'Bench A-01'})</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold uppercase">Floor & Shift</span>
                    <span className="font-bold text-gray-700 dark:text-gray-300">2nd Floor • Morning Shift</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-bold uppercase">Fee Clearance</span>
                    <span className="font-extrabold text-emerald-600">100% Cleared</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-full lg:w-auto">
                  <button
                    onClick={() => handleVerifyStudentAction(searchedStudent.name, searchedStudent.rollNumber)}
                    className="px-6 py-3 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Grant Entry & Mark Present
                  </button>
                </div>
              </div>
            ) : verifySearch.trim() !== '' && !verificationErrorReason ? (
              <div className="p-6 text-center text-xs text-gray-400 bg-gray-50 dark:bg-slate-800/30 rounded-xl">
                No matching candidate record found for &quot;{verifySearch}&quot;. Please verify candidate roll number.
              </div>
            ) : null}

          </TiltCard>
        </div>
      )}

      {/* 5. ATTENDANCE ROSTER TAB (Feature 3) */}
      {activeTab === 'attendance' && (
        <div className="space-y-5">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-5">
            
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                  Official Attendance Register
                </span>
                <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2 mt-1">
                  <ClipboardList className="w-5 h-5 text-emerald-600" />
                  Candidate Examination Attendance Sheet
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Lecture Room 402 • SE-214 Software Architecture & Design • Terminal Examination</p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button 
                  onClick={handleMarkAllPresent}
                  className="px-3.5 py-2 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs cursor-pointer shadow-sm"
                >
                  Mark All Present
                </button>
                <button 
                  onClick={handleExportAttendancePdf}
                  className="px-3.5 py-2 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Signature Sheet
                </button>
                <button 
                  onClick={() => {
                    const headers = ['Candidate Name', 'Roll Number', 'Department', 'Batch', 'Section', 'Status', 'Verified At'];
                    const rows = candidates.map(c => [c.name, c.rollNumber, c.department, c.batch, c.section, c.status, c.verifiedAt || 'N/A']);
                    handleExportCsv('Attendance_Register_Room402.csv', headers, rows);
                  }}
                  className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" /> Export Excel
                </button>
              </div>
            </div>

            {/* Attendance Calculation Stats Summary Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 p-4 bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl text-xs">
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold text-gray-400 uppercase">Total Enrolled</span>
                <span className="text-base font-black text-gray-900 dark:text-white block">{candidates.length} Students</span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold text-emerald-600 uppercase">Present</span>
                <span className="text-base font-black text-emerald-700 dark:text-emerald-400 block">
                  {candidates.filter(c => c.status === 'Present').length}
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold text-rose-500 uppercase">Absent</span>
                <span className="text-base font-black text-rose-600 dark:text-rose-400 block">
                  {candidates.filter(c => c.status === 'Absent').length}
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold text-amber-500 uppercase">Late Entry</span>
                <span className="text-base font-black text-amber-600 dark:text-amber-400 block">
                  {candidates.filter(c => c.status === 'Late').length}
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold text-blue-500 uppercase">Medical Leave</span>
                <span className="text-base font-black text-blue-600 dark:text-blue-400 block">
                  {candidates.filter(c => c.status === 'Medical Leave').length}
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300 uppercase">Attendance %</span>
                <span className="text-base font-black text-emerald-800 dark:text-emerald-300 block">
                  {Math.round(((candidates.filter(c => c.status === 'Present' || c.status === 'Late').length) / candidates.length) * 100)}%
                </span>
              </div>
            </div>

            {/* Attendance Roster Filters */}
            <div className="flex flex-col sm:flex-row gap-3 text-xs">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-400" />
                <input 
                  type="text" 
                  value={attendanceSearch}
                  onChange={(e) => setAttendanceSearch(e.target.value)}
                  placeholder="Filter candidate name or roll number..."
                  className="w-full pl-8 pr-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-900 dark:text-white"
                />
              </div>

              <select 
                value={attendanceDeptFilter}
                onChange={(e) => setAttendanceDeptFilter(e.target.value)}
                className="px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-900 dark:text-white"
              >
                <option value="All">All Departments</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
              </select>

              <select 
                value={attendanceSectionFilter}
                onChange={(e) => setAttendanceSectionFilter(e.target.value)}
                className="px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-900 dark:text-white"
              >
                <option value="All">All Sections</option>
                <option value="Section A">Section A</option>
                <option value="Section B">Section B</option>
              </select>
            </div>

            {/* Attendance Roster Table */}
            <div className="overflow-x-auto max-w-full min-w-0 rounded-xl">
              <table className="w-full text-left">
                <thead className="bg-gray-50 dark:bg-slate-800/40 text-[10px] font-bold uppercase text-gray-400 border-b border-gray-100 dark:border-slate-800">
                  <tr>
                    <th className="px-5 py-3.5">Candidate Name</th>
                    <th className="px-5 py-3.5">Roll Number</th>
                    <th className="px-5 py-3.5">Department</th>
                    <th className="px-5 py-3.5">Seat No</th>
                    <th className="px-5 py-3.5 text-center">Attendance Status Toggles</th>
                    <th className="px-5 py-3.5 text-right">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800 text-xs">
                  {candidates
                    .filter(c => {
                      const matchesSearch = attendanceSearch.trim() === '' || 
                        c.name.toLowerCase().includes(attendanceSearch.toLowerCase()) || 
                        c.rollNumber.toLowerCase().includes(attendanceSearch.toLowerCase());
                      const matchesDept = attendanceDeptFilter === 'All' || c.department === attendanceDeptFilter;
                      const matchesSec = attendanceSectionFilter === 'All' || c.section === attendanceSectionFilter;
                      return matchesSearch && matchesDept && matchesSec;
                    })
                    .map((cand) => (
                      <tr key={cand.id} className="hover:bg-emerald-50/30 transition-colors">
                        <td className="px-5 py-3 font-extrabold text-gray-900 dark:text-white">
                          {cand.name}
                        </td>
                        <td className="px-5 py-3 font-mono font-bold text-gray-700 dark:text-gray-300">
                          {cand.rollNumber}
                        </td>
                        <td className="px-5 py-3 text-gray-500 dark:text-gray-400">
                          {cand.department} ({cand.section})
                        </td>
                        <td className="px-5 py-3 font-mono font-bold text-emerald-600">
                          {cand.seatNumber}
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex justify-center gap-1 flex-wrap">
                            {(['Present', 'Absent', 'Late', 'Medical Leave', 'Misconduct'] as const).map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => handleStatusChange(cand.id, st)}
                                className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                                  cand.status === st
                                    ? st === 'Present'
                                      ? 'bg-[#DFF8EB] text-[#059669] border border-[#B3E3CA]'
                                      : st === 'Absent'
                                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                                      : st === 'Late'
                                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                      : st === 'Medical Leave'
                                      ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                      : 'bg-purple-100 text-purple-800 border border-purple-300'
                                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400 hover:text-gray-600'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </td>
                        <td className="px-5 py-3 text-right font-mono text-[11px] text-gray-400">
                          {cand.verifiedAt ? (
                            <span className="text-emerald-600 font-bold">Verified {cand.verifiedAt}</span>
                          ) : (
                            'Pending'
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-xs text-gray-400">Total Candidates: {candidates.length}</span>
              <button
                onClick={() => alert('Final examination attendance register submitted to Controller Database!')}
                className="px-5 py-2.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs shadow-md cursor-pointer transition-all"
              >
                Submit Official Attendance Register
              </button>
            </div>

          </TiltCard>
        </div>
      )}

      {/* 6. INCIDENT REPORTING TAB (Feature 4) */}
      {activeTab === 'incidents' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          
          {/* File New Incident Form with Image Upload Support */}
          <div className="lg:col-span-1">
            <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-4">
              <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-500" />
                Report Examination Incident
              </h2>
              <p className="text-xs text-gray-400">Log misconduct, cheating, wrong room entry, medical emergencies, or technical failures directly to the Controller of Examinations.</p>

              <form onSubmit={handleCreateIncident} className="space-y-3.5 text-xs">
                <div>
                  <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Incident Category</label>
                  <select 
                    value={newIncident.type}
                    onChange={(e) => setNewIncident({ ...newIncident, type: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-900 dark:text-white"
                  >
                    <option value="Cheating / Unfair Means">1. Cheating / Unfair Means</option>
                    <option value="Late Arrival">2. Late Arrival</option>
                    <option value="Wrong Examination Room">3. Wrong Examination Room</option>
                    <option value="Medical Emergency">4. Medical Emergency</option>
                    <option value="Technical Problem">5. Technical Problem</option>
                    <option value="Power Failure">6. Power Failure</option>
                    <option value="Student Misconduct">7. Student Misconduct</option>
                    <option value="Identity Verification Issue">8. Identity Verification Issue</option>
                    <option value="Missing Admit Card">9. Missing Admit Card</option>
                    <option value="Other Incident">10. Other Incident</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Candidate Roll Number (If Applicable)</label>
                  <input 
                    type="text" 
                    value={newIncident.studentRoll}
                    onChange={(e) => setNewIncident({ ...newIncident, studentRoll: e.target.value })}
                    placeholder="e.g. FA23-BSE-041"
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Severity Level</label>
                  <select 
                    value={newIncident.severity}
                    onChange={(e) => setNewIncident({ ...newIncident, severity: e.target.value as any })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-900 dark:text-white"
                  >
                    <option value="Low">Low - Informational</option>
                    <option value="Medium">Medium - Standard Review</option>
                    <option value="High - Urgent">High - Urgent Controller Action Needed</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Statement & Factual Details</label>
                  <textarea 
                    rows={3}
                    value={newIncident.description}
                    onChange={(e) => setNewIncident({ ...newIncident, description: e.target.value })}
                    placeholder="Describe facts, confiscated materials, or situation..."
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-medium text-gray-900 dark:text-white"
                  />
                </div>

                {/* Evidence Image Upload Support */}
                <div className="space-y-1.5">
                  <label className="font-bold text-gray-700 dark:text-gray-300 block">Attach Photo Evidence / Document</label>
                  {incidentImagePreview ? (
                    <div className="relative rounded-xl overflow-hidden border border-gray-200">
                      <img src={incidentImagePreview} alt="Preview" className="w-full h-32 object-cover" />
                      <button 
                        type="button"
                        onClick={() => setIncidentImagePreview(null)}
                        className="absolute top-2 right-2 p-1 bg-rose-600 text-white rounded-full cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center justify-center gap-2 p-3 bg-gray-50 dark:bg-slate-800 border border-dashed border-gray-300 dark:border-slate-700 rounded-xl cursor-pointer hover:bg-gray-100">
                      <Upload className="w-4 h-4 text-emerald-600" />
                      <span className="text-gray-600 dark:text-gray-400 font-bold">Upload Incident Photo</span>
                      <input type="file" accept="image/*" onChange={handleIncidentImageUpload} className="hidden" />
                    </label>
                  )}
                </div>

                <button 
                  type="submit"
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-all"
                >
                  <AlertTriangle className="w-4 h-4" /> Submit Official Incident Report
                </button>
              </form>
            </TiltCard>
          </div>

          {/* Incident Log Tracker with Print & Detail View */}
          <div className="lg:col-span-2">
            <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-4">
              <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center justify-between">
                <span className="flex items-center gap-2"><Shield className="w-5 h-5 text-emerald-600" /> Logged Incident Reports Log</span>
                <span className="text-xs text-gray-400 font-normal">{incidents.length} Total Incident Files</span>
              </h2>

              <div className="space-y-3">
                {incidents.map((inc) => (
                  <div key={inc.id} className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-3 text-xs">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="font-mono font-extrabold text-rose-600">{inc.id}</span>
                        <h3 className="font-extrabold text-gray-900 dark:text-white text-sm">{inc.incidentType}</h3>
                      </div>
                      <span className={`px-2.5 py-0.5 text-[10px] font-extrabold rounded-full ${
                        inc.severity.includes('High') 
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {inc.severity}
                      </span>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 font-medium">{inc.description}</p>

                    {inc.imageUrl && (
                      <div className="flex items-center gap-3 p-2 bg-white dark:bg-slate-900 rounded-xl border border-gray-200">
                        <img src={inc.imageUrl} alt="Evidence" className="w-12 h-12 object-cover rounded-lg" />
                        <span className="text-[11px] font-medium text-gray-500">{inc.caption || 'Photo evidence attached'}</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-slate-700 text-[11px] text-gray-400 font-medium">
                      <span>Candidate: <strong>{inc.studentRoll}</strong> • Room: <strong>{inc.roomNumber}</strong></span>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-emerald-600">{inc.status} ({inc.timestamp})</span>
                        <button 
                          onClick={() => handlePrintDocument(`Incident Report - ${inc.id}`, `<h3>Official Incident Statement ${inc.id}</h3><p>${inc.description}</p>`)}
                          className="px-2 py-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded font-bold cursor-pointer"
                        >
                          Print PDF
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard>
          </div>

        </div>
      )}

      {/* 7. TIMETABLE TAB */}
      {activeTab === 'timetable' && (
        <div className="space-y-5">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-600" />
                  Faculty Master Exam Timetable
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Switch between Daily, Weekly, and Monthly shift views.</p>
              </div>

              <div className="flex items-center gap-2">
                <div className="bg-gray-100 dark:bg-slate-800 p-1 rounded-xl flex items-center gap-1">
                  {(['daily', 'weekly', 'monthly'] as const).map(mode => (
                    <button
                      key={mode}
                      onClick={() => setTimetableViewMode(mode)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold capitalize cursor-pointer ${
                        timetableViewMode === mode ? 'bg-[#059669] text-white' : 'text-gray-500'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={handleExportSchedulePdf}
                  className="px-3.5 py-2 bg-[#059669] text-white font-bold rounded-xl text-xs cursor-pointer"
                >
                  Download Timetable PDF
                </button>
              </div>
            </div>

            {/* Timetable View Grid */}
            <div className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-200 text-xs">
              {timetableViewMode === 'weekly' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
                  {['Monday 20 Jul', 'Tuesday 21 Jul', 'Wednesday 22 Jul', 'Thursday 23 Jul', 'Friday 24 Jul'].map((day, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-gray-200 space-y-2">
                      <span className="font-extrabold text-[#059669] block border-b pb-1">{day}</span>
                      {idx === 4 ? (
                        <div className="p-2 bg-[#DFF8EB] rounded-lg text-[11px] space-y-0.5">
                          <span className="font-bold text-[#059669] block">SE-214 • Room 402</span>
                          <span className="text-gray-600 block">Morning Shift (09:00 AM)</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-[10px] block italic">No duties scheduled</span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-gray-500">
                  {timetableViewMode.toUpperCase()} Timetable View Active. All shifts synced with Registrar Database.
                </div>
              )}
            </div>
          </TiltCard>
        </div>
      )}

      {/* 8. DOCUMENT CENTER TAB */}
      {activeTab === 'reports' && (
        <div className="space-y-5">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-5">
            <div className="pb-4 border-b border-gray-100 dark:border-slate-800">
              <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                Faculty Invigilation Documents & Reports Hub
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">Download official printable duty letters, attendance records, and room layouts.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {[
                { title: "Official Invigilation Duty Slip", desc: "Signed letter confirming proctor shift & room assignment.", icon: FileText, pdfAction: handleExportSchedulePdf },
                { title: "Candidate Attendance Register", desc: "Room 402 student attendance roster with signatures.", icon: ClipboardList, pdfAction: handleExportAttendancePdf },
                { title: "Room Seating Plan Matrix", desc: "Bench layout & candidate seat coordinate diagram.", icon: MapPin, pdfAction: () => handlePrintDocument('Seating Plan Matrix', '<h3>Room Seat Matrix Diagram</h3>') },
                { title: "Exam Incident Log File", desc: "Reported violations and superintendent statements.", icon: AlertTriangle, pdfAction: () => handlePrintDocument('Incident Log File', '<h3>Incident Log File Summary</h3>') },
                { title: "Invigilator Rules & Guidelines", desc: "Official examination proctor rules and protocols booklet.", icon: Lock, pdfAction: () => handlePrintDocument('Invigilator Guidelines', '<h3>Invigilator Rules & Regulations</h3>') },
              ].map((rep, idx) => {
                const Icon = rep.icon;
                return (
                  <div key={idx} className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-3 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <Icon className="w-6 h-6 text-emerald-600" />
                      <h3 className="text-sm font-extrabold text-gray-900 dark:text-white">{rep.title}</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{rep.desc}</p>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button 
                        onClick={rep.pdfAction}
                        className="flex-1 py-2 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" /> PDF
                      </button>
                      <button 
                        onClick={rep.pdfAction}
                        className="flex-1 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" /> Excel
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </TiltCard>
        </div>
      )}

      {/* 9. ANNOUNCEMENTS TAB */}
      {activeTab === 'announcements' && (
        <div className="space-y-5">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <Bell className="w-5 h-5 text-orange-500" />
                  Controller of Examinations Official Circulars & Directives
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Urgent notices, schedule updates, and emergency room directives.</p>
              </div>

              <button 
                onClick={() => setAnnouncements(prev => prev.map(a => ({ ...a, isRead: true })))}
                className="px-3.5 py-1.5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-700 dark:text-gray-300 font-bold rounded-xl text-xs cursor-pointer"
              >
                Mark All as Read
              </button>
            </div>

            <div className="space-y-3">
              {announcements.map((anc) => (
                <div 
                  key={anc.id}
                  className={`p-4 rounded-2xl border transition-all text-xs flex justify-between items-start gap-4 ${
                    !anc.isRead 
                      ? 'bg-orange-50/60 dark:bg-orange-950/30 border-orange-200 dark:border-orange-900' 
                      : 'bg-gray-50 dark:bg-slate-800/30 border-gray-200 dark:border-slate-700'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-gray-900 dark:text-white text-xs">{anc.title}</span>
                      <span className="text-[10px] font-bold bg-orange-100 text-orange-800 px-2 py-0.5 rounded">
                        {anc.category}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 font-medium">{anc.message}</p>
                    <span className="text-[10px] text-gray-400 block pt-1">{anc.sender} • {anc.date}</span>
                  </div>

                  {!anc.isRead && (
                    <button 
                      onClick={() => setAnnouncements(prev => prev.map(a => a.id === anc.id ? { ...a, isRead: true } : a))}
                      className="px-2.5 py-1 bg-orange-600 text-white text-[10px] font-bold rounded-lg cursor-pointer shrink-0"
                    >
                      Dismiss
                    </button>
                  )}
                </div>
              ))}
            </div>
          </TiltCard>
        </div>
      )}

      {/* 10. NOTIFICATIONS TAB */}
      {activeTab === 'notifications' && (
        <div className="space-y-5">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <Bell className="w-5 h-5 text-emerald-600" />
                  Faculty Notifications Feed
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">Duty changes, room updates, and system alerts.</p>
              </div>

              <button 
                onClick={() => setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))}
                className="px-3.5 py-1.5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-700 dark:text-gray-300 font-bold rounded-xl text-xs cursor-pointer"
              >
                Mark All as Read
              </button>
            </div>

            <div className="space-y-3">
              {notifications.map((notif) => (
                <div 
                  key={notif.id}
                  className={`p-4 rounded-2xl border transition-all text-xs flex justify-between items-start gap-4 ${
                    !notif.isRead 
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900' 
                      : 'bg-gray-50 dark:bg-slate-800/30 border-gray-200 dark:border-slate-700'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-gray-900 dark:text-white text-xs">{notif.title}</span>
                      <span className="text-[10px] font-bold bg-[#DFF8EB] text-[#059669] px-2 py-0.5 rounded">
                        {notif.category}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 font-medium">{notif.message}</p>
                    <span className="text-[10px] text-gray-400 block pt-1">{notif.timestamp}</span>
                  </div>

                  {!notif.isRead && (
                    <button 
                      onClick={() => setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, isRead: true } : n))}
                      className="px-2.5 py-1 bg-[#059669] text-white text-[10px] font-bold rounded-lg cursor-pointer shrink-0"
                    >
                      Dismiss
                    </button>
                  )}
                </div>
              ))}
            </div>
          </TiltCard>
        </div>
      )}

      {/* 11. FACULTY PROFILE TAB */}
      {activeTab === 'profile' && (
        <div className="max-w-3xl space-y-5">
          <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-xs p-6 space-y-5">
            
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-slate-800">
              <h2 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-600" />
                Faculty Member Credentials & Contact Details
              </h2>

              <button 
                onClick={() => setIsEditingProfile(!isEditingProfile)}
                className="px-3.5 py-1.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                {isEditingProfile ? 'Cancel Editing' : 'Edit Permitted Fields'}
              </button>
            </div>

            {profileSuccessMsg && (
              <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold">
                {profileSuccessMsg}
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <div className="flex items-center gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
                <img src={teacherProfile.photoUrl} alt="Profile" className="w-16 h-16 rounded-2xl object-cover ring-2 ring-emerald-500/30" />
                <div>
                  <h3 className="text-base font-extrabold text-gray-900 dark:text-white">{teacherProfile.name}</h3>
                  <p className="text-xs text-gray-400 font-medium">{teacherProfile.designation} • {teacherProfile.department}</p>
                  <span className="text-[10px] font-mono text-emerald-600 font-bold block mt-0.5">
                    Employee ID: {teacherProfile.employeeId}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-gray-400 block mb-1">Full Name (Read-Only)</label>
                  <input type="text" value={teacherProfile.name} disabled className="w-full px-3 py-2 bg-gray-100 dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-500" />
                </div>

                <div>
                  <label className="font-bold text-gray-400 block mb-1">Official Email (Read-Only)</label>
                  <input type="text" value={teacherProfile.email} disabled className="w-full px-3 py-2 bg-gray-100 dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-500" />
                </div>

                <div>
                  <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Contact Phone Number</label>
                  <input 
                    type="text" 
                    value={teacherProfile.phone} 
                    disabled={!isEditingProfile}
                    onChange={(e) => setTeacherProfile({ ...teacherProfile, phone: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-xl font-bold ${
                      isEditingProfile 
                        ? 'bg-white dark:bg-slate-900 border-emerald-500 text-gray-900 dark:text-white' 
                        : 'bg-gray-100 dark:bg-slate-800/60 border-gray-200 dark:border-slate-700 text-gray-500'
                    }`}
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">Office Location & Hours</label>
                  <input 
                    type="text" 
                    value={teacherProfile.office} 
                    disabled={!isEditingProfile}
                    onChange={(e) => setTeacherProfile({ ...teacherProfile, office: e.target.value })}
                    className={`w-full px-3 py-2 border rounded-xl font-bold ${
                      isEditingProfile 
                        ? 'bg-white dark:bg-slate-900 border-emerald-500 text-gray-900 dark:text-white' 
                        : 'bg-gray-100 dark:bg-slate-800/60 border-gray-200 dark:border-slate-700 text-gray-500'
                    }`}
                  />
                </div>
              </div>

              {isEditingProfile && (
                <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex justify-end">
                  <button 
                    type="submit"
                    className="px-5 py-2.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> Save Profile Updates
                  </button>
                </div>
              )}
            </form>
          </TiltCard>
        </div>
      )}

      {/* FEATURE 1: AI INVIGILATOR ASSISTANT TAB */}
      {activeTab === 'ai_assistant' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column: AI Assistant Chat Panel */}
            <div className="lg:col-span-2 space-y-4">
              <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-sm p-6 space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#059669] to-[#10B981] flex items-center justify-center text-white shadow-md">
                      <Bot className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                        AI Invigilator Assistant
                        <span className="bg-[#DFF8EB] text-[#059669] text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                          AI Studio Grounded
                        </span>
                      </h2>
                      <p className="text-xs text-gray-400">Contextual guidance on university policies, SOPs & emergency procedures.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsSpeaking(!isSpeaking)}
                      className={`p-2 rounded-xl text-xs font-bold border cursor-pointer ${
                        isSpeaking ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-slate-700'
                      }`}
                      title="Toggle Speech Audio Output"
                    >
                      {isSpeaking ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Quick Suggestion Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    "What if student forgets Admit Card?",
                    "Procedure for Cheating Incident",
                    "Rules for Extra Answer Sheets",
                    "How to trigger Emergency SOS?",
                    "Exam room timing regulations"
                  ].map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendAiMessage(chip)}
                      className="px-3 py-1.5 bg-emerald-50/80 dark:bg-slate-800/80 hover:bg-emerald-100 text-emerald-800 dark:text-emerald-300 text-[11px] font-extrabold rounded-xl border border-emerald-200/60 dark:border-slate-700 cursor-pointer transition-all text-left"
                    >
                      💡 {chip}
                    </button>
                  ))}
                </div>

                {/* Messages Chat Area */}
                <div className="h-96 overflow-y-auto p-4 bg-gray-50/70 dark:bg-slate-800/40 rounded-2xl border border-gray-200/60 dark:border-slate-700/60 space-y-4">
                  {aiChatMessages.map(msg => (
                    <div
                      key={msg.id}
                      className={`flex gap-3 text-xs ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {msg.sender === 'ai' && (
                        <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}
                      <div className={`max-w-md p-3.5 rounded-2xl space-y-1.5 shadow-xs ${
                        msg.sender === 'user' 
                          ? 'bg-[#059669] text-white rounded-tr-none' 
                          : 'bg-white dark:bg-slate-900 border border-emerald-100 dark:border-slate-800 text-gray-800 dark:text-gray-200 rounded-tl-none'
                      }`}>
                        {msg.category && (
                          <span className="text-[9px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                            {msg.category}
                          </span>
                        )}
                        <p className="font-medium leading-relaxed text-xs">{msg.text}</p>
                        {msg.sources && msg.sources.length > 0 && (
                          <div className="pt-2 border-t border-emerald-100 dark:border-slate-800 text-[10px] text-emerald-700 dark:text-emerald-400 space-y-0.5 font-mono">
                            <span className="font-bold">Grounded Sources:</span>
                            {msg.sources.map((s, i) => (
                              <div key={i}>• {s}</div>
                            ))}
                          </div>
                        )}
                        <span className={`text-[9px] block text-right ${msg.sender === 'user' ? 'text-emerald-100' : 'text-gray-400'}`}>
                          {msg.timestamp}
                        </span>
                      </div>
                      {msg.sender === 'user' && (
                        <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-xs font-bold text-xs">
                          MA
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Input Area */}
                <form
                  onSubmit={(e) => { e.preventDefault(); handleSendAiMessage(); }}
                  className="flex items-center gap-2 pt-2"
                >
                  <button
                    type="button"
                    onClick={() => setIsVoiceActive(!isVoiceActive)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer ${
                      isVoiceActive ? 'bg-rose-500 text-white border-rose-600 animate-pulse' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-slate-700'
                    }`}
                    title="Voice Input Dictation"
                  >
                    <Mic className="w-4 h-4" />
                  </button>

                  <input
                    type="text"
                    value={aiQueryInput}
                    onChange={(e) => setAiQueryInput(e.target.value)}
                    placeholder={isVoiceActive ? "Listening to voice input..." : "Ask AI Assistant regarding exam rules, admit card SOPs, UMC..."}
                    className="flex-1 px-4 py-3 bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold text-gray-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />

                  <button
                    type="submit"
                    className="px-5 py-3 bg-[#059669] hover:bg-[#047857] text-white font-extrabold rounded-xl text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <Send className="w-4 h-4" /> Send
                  </button>
                </form>
              </TiltCard>
            </div>

            {/* Right Column: Knowledge Base & Examination Manual Search */}
            <div className="space-y-4">
              <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-sm p-5 space-y-4">
                <h3 className="text-xs font-extrabold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Search className="w-4 h-4 text-emerald-600" /> Search Exam Manual
                </h3>

                <input
                  type="text"
                  value={manualSearchQuery}
                  onChange={(e) => setManualSearchQuery(e.target.value)}
                  placeholder="Filter exam regulations..."
                  className="w-full px-3.5 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                />

                <div className="space-y-2.5 text-xs max-h-80 overflow-y-auto">
                  {[
                    { title: "Section 1: Duty Arrival & Sign-in", desc: "Invigilator must report 30 mins prior to exam start at Superintendent Office." },
                    { title: "Section 2: Question Paper Security", desc: "Sealed question envelopes must only be cut open 5 minutes before scheduled start in front of candidates." },
                    { title: "Section 3: Answer Sheet Counting", desc: "Collected scripts must equal count of Present candidates. Recheck before signing handover slip." },
                    { title: "Section 4: UMC & Malpractice", desc: "Do not destroy candidate paper. Mark unauthorized items and record in incident log." },
                  ].filter(i => manualSearchQuery === '' || i.title.toLowerCase().includes(manualSearchQuery.toLowerCase()) || i.desc.toLowerCase().includes(manualSearchQuery.toLowerCase()))
                   .map((rule, idx) => (
                    <div key={idx} className="p-3 bg-emerald-50/40 dark:bg-slate-800/40 rounded-xl border border-emerald-100/60 dark:border-slate-700 space-y-1">
                      <h4 className="font-extrabold text-gray-900 dark:text-white text-xs">{rule.title}</h4>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">{rule.desc}</p>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </div>

          </div>
        </div>
      )}

      {/* FEATURE 3: LIVE EXAM TIMER TAB */}
      {activeTab === 'timer' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            
            {/* Main Timer Dial */}
            <div className="lg:col-span-2 space-y-6">
              <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-200 dark:border-slate-800 shadow-md p-6 space-y-6 text-center">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-slate-800">
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-bold text-emerald-600 block">Lecture Room 402 • Academic Block A</span>
                    <h2 className="text-lg font-black text-gray-900 dark:text-white">Live Examination Countdown Timer</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                      examRemainingSeconds > 3600 ? 'bg-emerald-100 text-emerald-800' : examRemainingSeconds > 900 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800 animate-pulse'
                    }`}>
                      {examRemainingSeconds > 3600 ? 'Active Shift' : examRemainingSeconds > 900 ? 'Final Hour' : 'CRITICAL FINISH'}
                    </span>
                  </div>
                </div>

                {/* SVG Progress Ring */}
                <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="128" cy="128" r="100" stroke="currentColor" strokeWidth="16" className="text-gray-100 dark:text-slate-800" fill="transparent" />
                    <circle
                      cx="128" cy="128" r="100" stroke="currentColor" strokeWidth="16"
                      strokeDasharray={628}
                      strokeDashoffset={628 - (628 * (examTotalSeconds - examRemainingSeconds)) / examTotalSeconds}
                      strokeLinecap="round"
                      className={`transition-all duration-1000 ${
                        examRemainingSeconds > 3600 ? 'text-[#059669]' : examRemainingSeconds > 900 ? 'text-amber-500' : 'text-rose-600'
                      }`}
                      fill="transparent"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Remaining Time</span>
                    <div className="text-3xl font-black font-mono text-gray-900 dark:text-white mt-1">
                      {Math.floor(examRemainingSeconds / 3600).toString().padStart(2, '0')}:
                      {Math.floor((examRemainingSeconds % 3600) / 60).toString().padStart(2, '0')}:
                      {(examRemainingSeconds % 60).toString().padStart(2, '0')}
                    </div>
                    <span className="text-[10px] text-gray-500 font-bold mt-1">09:00 AM - 12:00 PM</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => setExamTimerRunning(!examTimerRunning)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-black text-white flex items-center gap-2 cursor-pointer shadow-md ${
                      examTimerRunning ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'
                    }`}
                  >
                    {examTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {examTimerRunning ? 'Pause Timer' : 'Resume Timer'}
                  </button>

                  <button
                    onClick={() => setExamRemainingSeconds(prev => prev + 300)}
                    className="px-4 py-2.5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-800 dark:text-gray-200 font-bold rounded-xl text-xs cursor-pointer"
                  >
                    +5 Mins Extra
                  </button>

                  <button
                    onClick={() => setExamRemainingSeconds(prev => prev + 600)}
                    className="px-4 py-2.5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-800 dark:text-gray-200 font-bold rounded-xl text-xs cursor-pointer"
                  >
                    +10 Mins Extra
                  </button>
                </div>
              </TiltCard>
            </div>

            {/* Announcement Log */}
            <div className="space-y-4">
              <TiltCard className="bg-white dark:bg-slate-900 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-sm p-5 space-y-4">
                <h3 className="text-xs font-extrabold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                  <Bell className="w-4 h-4 text-orange-500" /> Verbal Room Announcements
                </h3>

                <div className="space-y-2.5 text-xs max-h-96 overflow-y-auto">
                  {examAnnouncements.map(ann => (
                    <div key={ann.id} className="p-3 bg-amber-50/60 dark:bg-slate-800/50 rounded-xl border border-amber-200/60 dark:border-slate-700 space-y-1">
                      <div className="flex justify-between items-center text-[10px] text-amber-800 font-extrabold">
                        <span>ROOM BROADCAST</span>
                        <span>{ann.time}</span>
                      </div>
                      <p className="text-gray-800 dark:text-gray-200 font-medium">{ann.text}</p>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </div>

          </div>
        </div>
      )}

      {/* FEATURE 5: POST-EXAM ANALYTICS TAB */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center flex-wrap gap-3 pb-3 border-b border-gray-200 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-600" />
                Post-Exam Performance & Attendance Analytics
              </h2>
              <p className="text-xs text-gray-400">Reconciliation, candidate verification rate, and invigilation stats.</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleExportCsv('Post_Exam_Analytics_SE214.csv', ['Metric', 'Value'], [
                  ['Total Candidates', '60'],
                  ['Present Students', '55'],
                  ['Absent Students', '5'],
                  ['Attendance %', '91.7%'],
                  ['QR Verified %', '100%'],
                  ['Incidents Recorded', '1'],
                ])}
                className="px-3.5 py-2 bg-emerald-100 text-emerald-800 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" /> Export CSV
              </button>
              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 bg-[#059669] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Printer className="w-4 h-4" /> Print Analytics
              </button>
            </div>
          </div>

          {/* KPI Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5">
            {[
              { label: 'Total Enrolled', val: '60', sub: 'Supervised Seats', color: 'text-gray-900 dark:text-white' },
              { label: 'Present Students', val: '55', sub: '91.7% Attendance', color: 'text-emerald-600' },
              { label: 'Absent Students', val: '05', sub: '8.3% Absentees', color: 'text-rose-600' },
              { label: 'QR Verified', val: '55/55', sub: '100% Gate Clearance', color: 'text-blue-600' },
              { label: 'Logged Incidents', val: '01', sub: '1 UMC Action', color: 'text-amber-600' },
            ].map((kpi, idx) => (
              <TiltCard key={idx} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-emerald-100/60 dark:border-slate-800 shadow-xs">
                <span className="text-[10px] font-extrabold uppercase text-gray-400 block">{kpi.label}</span>
                <span className={`text-2xl font-black mt-1 block ${kpi.color}`}>{kpi.val}</span>
                <span className="text-[10px] text-gray-500 block font-medium mt-0.5">{kpi.sub}</span>
              </TiltCard>
            ))}
          </div>

          {/* Visual Charts */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            
            {/* Attendance Breakdown Bar Chart */}
            <TiltCard className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <PieChart className="w-4 h-4 text-emerald-600" /> Student Attendance Breakdown
              </h3>

              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-emerald-700 dark:text-emerald-400">Present (53)</span>
                    <span className="text-gray-800 dark:text-gray-200">88.3%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '88.3%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-amber-700 dark:text-amber-400">Late Arrivals (2)</span>
                    <span className="text-gray-800 dark:text-gray-200">3.3%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '3.3%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-rose-700 dark:text-rose-400">Absent (5)</span>
                    <span className="text-gray-800 dark:text-gray-200">8.4%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full" style={{ width: '8.4%' }}></div>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Room Seat Efficiency Chart */}
            <TiltCard className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-emerald-100/60 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-600" /> Room & Invigilation Efficiency
              </h3>

              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-blue-700 dark:text-blue-400">Room Seat Capacity Utilization</span>
                    <span className="text-gray-800 dark:text-gray-200">91.7%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '91.7%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-purple-700 dark:text-purple-400">Digital QR Verification Rate</span>
                    <span className="text-gray-800 dark:text-gray-200">100%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-emerald-700 dark:text-emerald-400">Checklist Handover Verification</span>
                    <span className="text-gray-800 dark:text-gray-200">100% Completed</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>
              </div>
            </TiltCard>

          </div>
        </div>
      )}

      {/* Duty Slip Modal */}
      {selectedDutyForSlip && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-lg w-full rounded-3xl shadow-2xl border border-emerald-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h3 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" /> Official Invigilation Duty Slip
              </h3>
              <button onClick={() => setSelectedDutyForSlip(null)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>

            <div className="p-4 bg-emerald-50/50 dark:bg-slate-800/60 rounded-2xl border border-emerald-200 text-xs space-y-2 font-mono">
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>NUTECH EXAM SLIP #{selectedDutyForSlip.id}</span>
                <span>ISSUED BY REGISTRAR</span>
              </div>
              <h4 className="text-base font-black text-gray-900 dark:text-white font-sans">{selectedDutyForSlip.examName}</h4>
              <p className="text-emerald-700 font-bold">{selectedDutyForSlip.courseCode} • {selectedDutyForSlip.department}</p>
              <div className="grid grid-cols-2 gap-2 pt-2 text-gray-700 font-sans">
                <div>Date: <b>{selectedDutyForSlip.date}</b></div>
                <div>Shift: <b>{selectedDutyForSlip.shift}</b></div>
                <div>Time: <b>{selectedDutyForSlip.time}</b></div>
                <div>Reporting: <b>{selectedDutyForSlip.reportingTime}</b></div>
                <div>Venue: <b>{selectedDutyForSlip.room}</b></div>
                <div>Building: <b>{selectedDutyForSlip.building} ({selectedDutyForSlip.floor})</b></div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button 
                onClick={handleExportSchedulePdf}
                className="px-4 py-2 bg-[#059669] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Print / Download PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Duty Modal */}
      {selectedDutyForShare && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl shadow-2xl border border-orange-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h3 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <Share2 className="w-5 h-5 text-orange-600" /> Share Invigilation Duty Details
              </h3>
              <button onClick={() => setSelectedDutyForShare(null)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
            </div>

            <p className="text-xs text-gray-600">Share duty details for {selectedDutyForShare.courseCode} ({selectedDutyForShare.examName}) in {selectedDutyForShare.room}:</p>

            <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl text-xs font-mono text-gray-700 dark:text-gray-300">
              Invigilation Duty: {selectedDutyForShare.courseCode} - {selectedDutyForShare.examName} | Date: {selectedDutyForShare.date} | Time: {selectedDutyForShare.time} | Venue: {selectedDutyForShare.room} ({selectedDutyForShare.building})
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`Invigilation Duty: ${selectedDutyForShare.courseCode} - ${selectedDutyForShare.examName} | Date: ${selectedDutyForShare.date} | Time: ${selectedDutyForShare.time} | Venue: ${selectedDutyForShare.room}`);
                  setShareCopied(true);
                  setTimeout(() => setShareCopied(false), 3000);
                }}
                className="flex-1 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Copy className="w-4 h-4" /> {shareCopied ? 'Copied to Clipboard!' : 'Copy Share Link'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Smart Duty Completion Official Report Modal */}
      {showDutyReportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 max-w-3xl w-full rounded-3xl shadow-2xl border border-emerald-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 my-8">
            
            {/* Report Header */}
            <div className="flex justify-between items-start pb-4 border-b-2 border-emerald-500">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl flex items-center justify-center text-white shadow-md font-black text-xl">
                  EX
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 tracking-wider block">
                    NATIONAL UNIVERSITY OF TECHNOLOGY • OFFICE OF CONTROLLER OF EXAMINATIONS
                  </span>
                  <h2 className="text-lg font-black text-gray-900 dark:text-white">
                    Official Examination Duty Completion & Reconciliation Report
                  </h2>
                  <span className="text-xs font-mono text-gray-400 font-bold block">
                    Document Ref: REPORT-SE214-DUTY-101 | Issued: {completionTimestamp || 'July 24, 2026'}
                  </span>
                </div>
              </div>
              <button onClick={() => setShowDutyReportModal(false)} className="text-gray-400 hover:text-gray-600 p-1.5 cursor-pointer rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Teacher & Venue Metadata */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-emerald-50/60 dark:bg-slate-800/80 rounded-2xl border border-emerald-200/80 text-xs">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase block">Invigilator Name</span>
                <span className="font-extrabold text-gray-900 dark:text-white">{teacherProfile.name}</span>
                <span className="text-[10px] text-emerald-700 dark:text-emerald-400 block font-mono">ID: {teacherProfile.employeeId}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase block">Department</span>
                <span className="font-extrabold text-gray-900 dark:text-white">{teacherProfile.department}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase block">Examination Venue</span>
                <span className="font-extrabold text-gray-900 dark:text-white">Lecture Room 402</span>
                <span className="text-[10px] text-gray-500 block">Academic Block A (2nd Floor)</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase block">Course & Session</span>
                <span className="font-extrabold text-gray-900 dark:text-white">SE-214 Architecture</span>
                <span className="text-[10px] text-gray-500 block">Morning Shift (09:00 - 12:00)</span>
              </div>
            </div>

            {/* Attendance & Answer Sheet Reconciliation Table */}
            <div className="space-y-3">
              <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-emerald-600" />
                Attendance & Answer Booklet Reconciliation Summary
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                <div className="p-2.5 bg-gray-50 dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
                  <span className="text-[10px] text-gray-400 font-bold block">Enrolled Students</span>
                  <span className="text-base font-black text-gray-900 dark:text-white font-mono">{candidates.length}</span>
                </div>
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl border border-emerald-200">
                  <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold block">Present Students</span>
                  <span className="text-base font-black text-emerald-800 dark:text-emerald-200 font-mono">
                    {candidates.filter(c => c.status === 'Present' || c.status === 'Late').length}
                  </span>
                </div>
                <div className="p-2.5 bg-rose-50 dark:bg-rose-950/50 rounded-xl border border-rose-200">
                  <span className="text-[10px] text-rose-700 dark:text-rose-400 font-bold block">Absent Students</span>
                  <span className="text-base font-black text-rose-800 dark:text-rose-200 font-mono">
                    {candidates.filter(c => c.status === 'Absent').length}
                  </span>
                </div>
                <div className="p-2.5 bg-blue-50 dark:bg-blue-950/50 rounded-xl border border-blue-200">
                  <span className="text-[10px] text-blue-700 dark:text-blue-400 font-bold block">QR Verification</span>
                  <span className="text-base font-black text-blue-800 dark:text-blue-200 font-mono">
                    {candidates.filter(c => c.verifiedAt && c.verifiedAt !== '').length}
                  </span>
                </div>
                <div className="p-2.5 bg-emerald-100 dark:bg-emerald-900/60 rounded-xl border border-emerald-300">
                  <span className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold block">Collected Answer Sheets</span>
                  <span className="text-base font-black text-emerald-900 dark:text-white font-mono">
                    {collectedAnswerSheetsInput} (100% Match)
                  </span>
                </div>
              </div>
            </div>

            {/* Incident Summary */}
            <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl text-xs space-y-1">
              <span className="font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                Logged Examination Incidents & Discrepancies
              </span>
              <p className="text-amber-800 dark:text-amber-300 text-[11px]">
                • 1 Unfair Means / Misconduct Incident recorded for Roll No FA23-BCS-036 (Confiscated unauthorized material attached to controller packet).
              </p>
            </div>

            {/* Checklist Verification Summary */}
            <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 text-xs">
              <span className="font-extrabold text-gray-800 dark:text-gray-200 block mb-1">
                Verified Checklist Protocol (20 Tasks)
              </span>
              <div className="flex flex-wrap gap-1.5 text-[10px]">
                {smartChecklist.map((chk, i) => (
                  <span key={chk.id} className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 rounded font-semibold flex items-center gap-1">
                    ✓ Task {i + 1}
                  </span>
                ))}
              </div>
            </div>

            {/* Digital Signatures Block */}
            <div className="pt-4 border-t-2 border-gray-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              
              {/* Teacher Signature Box */}
              <div className="p-4 bg-emerald-50/50 dark:bg-slate-800/50 rounded-2xl border border-emerald-200 space-y-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase block">Invigilator Digital Signature</span>
                <div className="font-serif italic text-lg text-emerald-900 dark:text-emerald-200 font-black tracking-wider border-b border-emerald-300 pb-1">
                  {digitalSignatureInput || 'Dr. M. Asif'}
                </div>
                <div className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 space-y-0.5">
                  <div>Verification Hash: <span className="font-bold">{signatureHash || 'SIG-EXAM-2026-982410'}</span></div>
                  <div>Timestamp: {completionTimestamp || 'July 24, 2026, 12:05 PM'}</div>
                </div>
              </div>

              {/* Controller Desk Signature & Seal Area */}
              <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-2 relative">
                <span className="text-[10px] text-gray-400 font-bold uppercase block">Controller of Examinations Seal & Approval</span>
                <div className="h-10 flex items-end font-serif text-sm font-bold text-gray-400 border-b border-gray-300 pb-1">
                  Pending Controller Verification
                </div>
                <div className="absolute top-2 right-3 w-16 h-16 rounded-full border-2 border-dashed border-emerald-500/40 flex items-center justify-center text-[8px] font-mono font-black text-emerald-600 text-center rotate-12 bg-white/80 dark:bg-slate-900/80">
                  OFFICIAL<br />EXAM SEAL
                </div>
                <span className="text-[10px] text-gray-400 block pt-1">
                  Received & Logged at Secret Branch
                </span>
              </div>

            </div>

            {/* Export & Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-gray-100 dark:border-slate-800">
              <span className="text-[10px] font-mono text-gray-400">
                Generated automatically by MenteX ERP System
              </span>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 sm:flex-initial px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Print / Export PDF
                </button>
                <button
                  type="button"
                  onClick={() => handleExportCsv(
                    'Duty_Completion_Report_SE214.csv',
                    ['Roll Number', 'Student Name', 'Status', 'Verification Time', 'Seat Number'],
                    candidates.map(c => [c.rollNumber, c.name, c.status, c.verifiedAt || 'N/A', c.seatNumber || 'N/A'])
                  )}
                  className="flex-1 sm:flex-initial px-4 py-2 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 hover:bg-emerald-200 cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4" /> Export Excel
                </button>
                <button
                  type="button"
                  onClick={() => setShowDutyReportModal(false)}
                  className="px-3.5 py-2 bg-gray-200 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-bold rounded-xl text-xs hover:bg-gray-300 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* QR Scanner Modal Triggered from anywhere */}
      {showScannerModal && (
        <QRScannerModal 
          students={students} 
          onClose={() => setShowScannerModal(false)} 
        />
      )}

      {/* FEATURE 2: EMERGENCY SOS DISPATCH MODAL */}
      {showSosModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-xl w-full rounded-3xl shadow-2xl border-2 border-rose-500 p-6 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-3 border-b border-rose-200 dark:border-rose-900">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-rose-600 text-white rounded-2xl animate-pulse">
                  <Siren className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-rose-600 dark:text-rose-400">
                    EMERGENCY SOS DISPATCH
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    1-Click High-Priority Broadcast to University Authorities
                  </p>
                </div>
              </div>
              <button onClick={() => setShowSosModal(false)} className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Emergency Type Selection */}
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-800 dark:text-gray-200 uppercase">
                Select Emergency Incident Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Medical Emergency",
                  "Student Misconduct",
                  "Cheating Incident",
                  "Power Failure",
                  "Fire Hazard",
                  "Security Incident",
                  "Technical Issue",
                  "Missing Student",
                  "Unauthorized Entry",
                  "Room Damage"
                ].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSosType(type)}
                    className={`p-2.5 rounded-xl text-xs font-extrabold text-left border transition-all cursor-pointer ${
                      sosType === type
                        ? 'bg-rose-500 text-white border-rose-600 shadow-md'
                        : 'bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-800 dark:text-gray-200 hover:bg-rose-50'
                    }`}
                  >
                    • {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Location & Teacher Info Box */}
            <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 rounded-2xl border border-rose-200 dark:border-rose-900 text-xs space-y-1">
              <div className="flex justify-between font-bold text-rose-900 dark:text-rose-200">
                <span>Location: Lecture Room 402 (Block A, 2nd Floor)</span>
                <span>Invigilator: {activeTeacher.name}</span>
              </div>
              <p className="text-[10px] text-rose-700 dark:text-rose-300">
                Exact room coordinates and timestamp will be automatically attached to dispatch logs.
              </p>
            </div>

            {/* Additional Remarks */}
            <div className="space-y-1">
              <label className="text-xs font-black text-gray-800 dark:text-gray-200">
                Incident Remarks & Urgent Details
              </label>
              <textarea
                value={sosDescription}
                onChange={(e) => setSosDescription(e.target.value)}
                rows={2}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSosModal(false)}
                className="px-4 py-2.5 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-bold rounded-xl text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleTriggerEmergencySos}
                className="px-6 py-2.5 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-black rounded-xl text-xs shadow-lg shadow-rose-900/40 cursor-pointer flex items-center gap-2"
              >
                <Siren className="w-4 h-4 animate-spin" /> BROADCAST SOS ALERT NOW
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FEATURE 1: AI INVIGILATOR ASSISTANT DRAWER MODAL */}
      {showAiAssistantModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-end p-0 sm:p-4">
          <div className="bg-white dark:bg-slate-900 max-w-lg w-full h-full sm:h-auto sm:max-h-[90vh] rounded-none sm:rounded-3xl shadow-2xl border border-emerald-200 dark:border-slate-800 p-6 flex flex-col justify-between space-y-4 animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-gray-900 dark:text-white">AI Invigilator Assistant</h3>
                  <span className="text-[10px] text-emerald-600 font-bold">Grounded SOP Rules Engine</span>
                </div>
              </div>
              <button onClick={() => setShowAiAssistantModal(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 p-2 bg-gray-50/60 dark:bg-slate-800/40 rounded-2xl border border-gray-100 dark:border-slate-800">
              {aiChatMessages.map(msg => (
                <div key={msg.id} className={`p-3 rounded-xl text-xs space-y-1 ${
                  msg.sender === 'user' ? 'bg-[#059669] text-white ml-8' : 'bg-white dark:bg-slate-900 border text-gray-800 dark:text-gray-200 mr-8'
                }`}>
                  <p className="font-medium">{msg.text}</p>
                  <span className="text-[9px] text-gray-400 block text-right">{msg.timestamp}</span>
                </div>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSendAiMessage(); }} className="flex items-center gap-2 pt-2">
              <input
                type="text"
                value={aiQueryInput}
                onChange={(e) => setAiQueryInput(e.target.value)}
                placeholder="Ask AI Assistant..."
                className="flex-1 px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800 border rounded-xl text-xs font-bold"
              />
              <button type="submit" className="p-2.5 bg-[#059669] text-white rounded-xl cursor-pointer">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating AI Assistant Trigger Button */}
      <button
        onClick={() => setShowAiAssistantModal(true)}
        className="fixed bottom-12 right-6 sm:right-8 z-40 px-4 py-3 bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669] text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer ring-4 ring-emerald-300/40 flex items-center gap-2.5 border border-emerald-300/30 shrink-0"
        title="AI Invigilator Assistant"
      >
        <Bot className="w-5 h-5 text-emerald-100 shrink-0" />
        <span className="font-extrabold text-xs tracking-wide whitespace-nowrap">
          AI Assistant
        </span>
      </button>

    </div>
  );
}

export default TeacherPortal;
