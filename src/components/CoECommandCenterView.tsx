import React, { useState, useEffect } from 'react';
import { 
  Radio, Activity, Shield, Users, Landmark, Clock, CheckCircle2, AlertTriangle, 
  XCircle, Search, Filter, RefreshCw, Send, FileText, Download, Printer, FileSpreadsheet, 
  QrCode, Bell, Cpu, Server, HardDrive, ShieldAlert, Award, MapPin, Building, 
  ChevronRight, Sparkles, MessageSquare, AlertOctagon, HelpCircle, Eye, Check, 
  Database, Zap, Lock, BarChart3, Layers, UserCheck, Calendar, ArrowUpRight, Flame,
  Wifi, PhoneCall, Mail, Share2, Plus, Terminal, Play, Pause, RotateCcw, CloudSun, Sliders
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, Teacher, Room, Exam, RecentActivity } from '../types';

interface CoECommandCenterViewProps {
  students: Student[];
  teachers: Teacher[];
  rooms: Room[];
  exams: Exam[];
  activities: RecentActivity[];
  onNavigate: (tab: string) => void;
}

export default function CoECommandCenterView({
  students,
  teachers,
  rooms,
  exams,
  activities,
  onNavigate
}: CoECommandCenterViewProps) {
  // Main Tab Navigation inside CoE Command Center
  const [activeMainTab, setActiveMainTab] = useState<
    'overview' | 'map' | 'exams' | 'students' | 'teachers' | 'incidents' | 'notifications' | 'health' | 'reports' | 'analytics' | 'actions' | 'audit' | 'ai' | 'replay'
  >('overview');

  // Exam Replay State
  const [replayStep, setReplayStep] = useState<number>(3); // Default at 09:00 Exam Started
  const [isPlayingReplay, setIsPlayingReplay] = useState<boolean>(false);

  useEffect(() => {
    let timer: any;
    if (isPlayingReplay) {
      timer = setInterval(() => {
        setReplayStep(prev => (prev < 6 ? prev + 1 : 0));
      }, 2500);
    }
    return () => clearInterval(timer);
  }, [isPlayingReplay]);

  // Search and Filters for Student / Teacher / Room Search
  const [studentSearch, setStudentSearch] = useState('');
  const [studentDeptFilter, setStudentDeptFilter] = useState('All');
  const [studentStatusFilter, setStudentStatusFilter] = useState('All');

  const [teacherSearch, setTeacherSearch] = useState('');
  const [teacherDeptFilter, setTeacherDeptFilter] = useState('All');

  // Selected Floor & Block for Interactive Campus Map
  const [selectedBlock, setSelectedBlock] = useState<'Academic' | 'Khalid' | 'Laboratory' | 'Administrative'>('Academic');
  const [selectedFloor, setSelectedFloor] = useState<number>(2); // Default to Floor 2
  const [selectedRoomModal, setSelectedRoomModal] = useState<any | null>(null);

  // Incidents Filter & Resolution state
  const [incidentCategory, setIncidentCategory] = useState<string>('All');
  const [incidentsList, setIncidentsList] = useState([
    { id: 'INC-901', type: 'Cheating', room: 'Room 302', floor: 'Floor 3', student: 'Ahmad Hassan (CS-2024-089)', teacher: 'Prof. Sarah Khan', priority: 'High', status: 'Pending', officer: 'Dr. Tariq Mahmood', time: '12 mins ago', details: 'Unauthorized handwritten sheet detected under answer booklet.' },
    { id: 'INC-902', type: 'Wrong Room', room: 'Room 201', floor: 'Floor 2', student: 'Fatima Noor (SE-2023-014)', teacher: 'Dr. M. Asif', priority: 'Low', status: 'Resolved', officer: 'Reg. Admin Node', time: '25 mins ago', details: 'Student misread hall slip; escorted to assigned Room 304.' },
    { id: 'INC-903', type: 'Medical Emergency', room: 'Room 401', floor: 'Floor 4', student: 'Zainab Ali (EE-2022-055)', teacher: 'Engr. A. Raza', priority: 'High', status: 'In Progress', officer: 'Dr. Emergency Relief', time: '38 mins ago', details: 'Student reported dizziness; medical team dispatched with first aid.' },
    { id: 'INC-904', type: 'Technical Issue', room: 'Room 502', floor: 'Floor 5', student: 'N/A (System Wide)', teacher: 'Prof. Usman Ali', priority: 'Medium', status: 'Resolved', officer: 'IT Helpdesk', time: '1 hour ago', details: 'Invigilator QR scanner re-authenticated to central server.' },
    { id: 'INC-905', type: 'Power Failure', room: 'Room 601', floor: 'Floor 6', student: 'N/A', teacher: 'Dr. Hamza Shah', priority: 'Medium', status: 'Resolved', officer: 'Campus Electrical', time: '2 hours ago', details: 'Backup generator switched within 12 seconds.' }
  ]);

  // Smart Notification Form State
  const [notifTargetGroup, setNotifTargetGroup] = useState<string>('All Students');
  const [notifDept, setNotifDept] = useState<string>('All');
  const [notifBatch, setNotifBatch] = useState<string>('All');
  const [notifMessage, setNotifMessage] = useState<string>('');
  const [channelEmail, setChannelEmail] = useState(true);
  const [channelWhatsApp, setChannelWhatsApp] = useState(true);
  const [channelInApp, setChannelInApp] = useState(true);
  const [notifHistory, setNotifHistory] = useState([
    { id: 'NT-881', target: 'Morning Shift Students (12,850)', channel: 'In-App + Email + WhatsApp', message: 'Morning shift exam seating allocations locked. Bring printed QR Admit Cards.', sentAt: 'Today, 08:30 AM', status: 'DELIVERED (100%)' },
    { id: 'NT-880', target: 'All Invigilator Teachers (52)', channel: 'WhatsApp + In-App', message: 'Invigilator briefing at CoE Secretariat completed. Proceed to assigned halls.', sentAt: 'Today, 08:15 AM', status: 'DELIVERED (98%)' }
  ]);

  // AI Assistant State
  const [aiQuery, setAiQuery] = useState('');
  const [aiMessages, setAiMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string; timestamp: string }>>([
    {
      role: 'assistant',
      content: 'Greetings Controller of Examinations. I am your CoE AI Command Assistant. Ask me anything about ongoing exams, student check-ins, room capacities, teacher duties, or incident statuses.',
      timestamp: 'Just now'
    }
  ]);

  // Toast Notification
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  // Countdown timer for ongoing exam shift
  const [timeLeft, setTimeLeft] = useState('01:42:15');
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const h = String(1 - (now.getHours() % 2)).padStart(2, '0');
      const m = String(59 - now.getMinutes()).padStart(2, '0');
      const s = String(59 - now.getSeconds()).padStart(2, '0');
      setTimeLeft(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filtered Students
  const filteredStudents = students.filter(st => {
    const matchesSearch = 
      st.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
      st.rollNumber.toLowerCase().includes(studentSearch.toLowerCase()) ||
      (st.registrationNumber && st.registrationNumber.toLowerCase().includes(studentSearch.toLowerCase()));
    
    const matchesDept = studentDeptFilter === 'All' || st.department === studentDeptFilter;
    const matchesStatus = studentStatusFilter === 'All' || st.status === studentStatusFilter;

    return matchesSearch && matchesDept && matchesStatus;
  });

  // Filtered Teachers
  const filteredTeachers = teachers.filter(tc => {
    const matchesSearch = 
      tc.name.toLowerCase().includes(teacherSearch.toLowerCase()) ||
      tc.email.toLowerCase().includes(teacherSearch.toLowerCase());
    const matchesDept = teacherDeptFilter === 'All' || tc.department === teacherDeptFilter;
    return matchesSearch && matchesDept;
  });

  // Handle Notification Send
  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifMessage.trim()) return;

    const channels = [];
    if (channelInApp) channels.push('In-App');
    if (channelEmail) channels.push('Email');
    if (channelWhatsApp) channels.push('WhatsApp');

    const newNotif = {
      id: `NT-${Math.floor(Math.random() * 900) + 100}`,
      target: `${notifTargetGroup} (${notifDept !== 'All' ? notifDept : 'All Depts'})`,
      channel: channels.join(' + ') || 'In-App',
      message: notifMessage,
      sentAt: 'Just now',
      status: 'DELIVERED (100%)'
    };

    setNotifHistory([newNotif, ...notifHistory]);
    setNotifMessage('');
    showToast(`Broadcast notification successfully dispatched to ${notifTargetGroup}!`);
  };

  // Handle AI Query
  const handleAiAsk = (promptText?: string) => {
    const textToSubmit = promptText || aiQuery;
    if (!textToSubmit.trim()) return;

    const userMsg = { role: 'user' as const, content: textToSubmit, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    
    let aiResponse = '';
    const q = textToSubmit.toLowerCase();

    if (q.includes('active') || q.includes('how many exam')) {
      aiResponse = `Currently, there are 8 exams actively running in the Morning Shift across 40 halls in the Academic Block. Total students seated: 12,850.`;
    } else if (q.includes('room') || q.includes('full') || q.includes('capacity')) {
      aiResponse = `Floor 3 (Rooms 301-314) is currently at 100% capacity (14/14 halls occupied). Rooms 201, 302, 401, and 502 have reached maximum student seat limit (40/40 seats filled).`;
    } else if (q.includes('teacher') || q.includes('absent')) {
      aiResponse = `There are currently 2 teachers marked as Absent/On Leave: Prof. Bilal Ahmed (Software Eng) and Dr. Ayesha Siddiqui (Electrical). Assistant invigilators have been auto-assigned.`;
    } else if (q.includes('incident') || q.includes('cheating')) {
      aiResponse = `There are 5 reported incidents today: 1 High Priority Cheating case in Room 302 (Pending decision), 1 Medical Emergency in Room 401 (Under treatment), and 3 resolved technical/room routing cases.`;
    } else if (q.includes('report') || q.includes('attendance')) {
      aiResponse = `Master Attendance Rate for Morning Shift is 98.2% (12,850 present out of 13,080 expected). You can export the official PDF/Excel report from the Report Center tab.`;
    } else {
      aiResponse = `CoE Assistant Analysis: All examination parameters in Academic Block Floors 2-6 are operating normally under SLA standard 99.9%. 12,390 students verified via QR scan code. Zero critical security breaches detected.`;
    }

    const assistantMsg = { role: 'assistant' as const, content: aiResponse, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };

    setAiMessages(prev => [...prev, userMsg, assistantMsg]);
    setAiQuery('');
  };

  // Export handlers
  const handleExport = (type: string) => {
    if (type === 'print') {
      window.print();
      return;
    }
    showToast(`Downloading CoE Master ${type.toUpperCase()} Report...`);
  };

  return (
    <div className="space-y-6 animate-fade-in text-gray-900 dark:text-gray-100">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-8 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-emerald-500/40 flex items-center gap-3 text-xs font-bold"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER MISSION CONTROL HERO BANNER */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-slate-800 relative overflow-hidden">
        
        {/* Glow Accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="px-3.5 py-1 bg-orange-500/20 text-orange-400 border border-orange-500/40 rounded-full text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5 backdrop-blur-md">
                <Radio className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
                CoE CENTRAL MISSION CONTROL ROOM
              </span>
              <span className="text-gray-400 text-xs font-medium flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live Telemetry Synchronized
              </span>
              <span className="text-gray-400 text-xs font-mono">Academic Session 2025-2026</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white flex items-center gap-3">
              Controller of Examinations Command Center
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-3xl font-medium leading-relaxed">
              Unified real-time university examination control room. Monitor campus halls, student check-ins, invigilator duties, incidents, QR verifications, system health, and AI decision support from a single screen.
            </p>
          </div>

          {/* Countdown, Weather & Quick Control */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Live Campus Weather */}
            <div className="bg-slate-900/90 border border-slate-700/90 rounded-2xl p-3 flex items-center gap-3 text-xs shadow-inner">
              <CloudSun className="w-6 h-6 text-amber-400 animate-pulse" />
              <div>
                <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider block">Campus Weather</span>
                <span className="text-sm font-black font-mono text-amber-300">28°C Sunny • Clear</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-700/90 rounded-2xl p-3 flex items-center gap-3 text-xs shadow-inner">
              <Clock className="w-6 h-6 text-orange-400 animate-spin" />
              <div>
                <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider block">Morning Shift Clock</span>
                <span className="text-lg font-black font-mono text-emerald-400">{timeLeft}</span>
              </div>
            </div>

            <button
              onClick={() => handleExport('pdf')}
              className="px-4 py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs rounded-2xl shadow-lg transition-all flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Export CoE Report</span>
            </button>
          </div>

        </div>

      </div>

      {/* TOP COMMAND CENTER NAVIGATION TABS */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-2 border border-gray-200 dark:border-slate-800 shadow-sm overflow-x-auto custom-scrollbar">
        <div className="flex items-center gap-1 min-w-max text-xs font-bold">
          {[
            { id: 'overview', label: '1. Executive Overview', icon: Activity },
            { id: 'map', label: '2. Live Campus Map', icon: Building },
            { id: 'exams', label: '3. Live Exam Monitor', icon: Shield },
            { id: 'students', label: '4. Live Student Monitor', icon: Users },
            { id: 'teachers', label: '5. Live Teacher Monitor', icon: UserCheck },
            { id: 'incidents', label: '6. Incident Center', icon: AlertOctagon },
            { id: 'notifications', label: '7. Smart Notifications', icon: Bell },
            { id: 'health', label: '8. System Health', icon: Cpu },
            { id: 'reports', label: '9. Report Center', icon: FileSpreadsheet },
            { id: 'analytics', label: '10. Analytics', icon: BarChart3 },
            { id: 'actions', label: '11. Quick Actions', icon: Zap },
            { id: 'audit', label: '12. Audit Logs', icon: Terminal },
            { id: 'ai', label: '13. AI Command AI', icon: Sparkles },
            { id: 'replay', label: '14. Exam Replay', icon: Play },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeMainTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveMainTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive 
                    ? 'bg-slate-900 text-white dark:bg-orange-600 dark:text-white shadow-md font-extrabold' 
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-orange-400 dark:text-white' : 'text-gray-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: EXECUTIVE OVERVIEW */}
      {activeMainTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Executive KPI Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-1 hover:border-orange-300 transition-all">
              <div className="flex items-center justify-between text-gray-500">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">Active Exams</span>
                <Radio className="w-4 h-4 text-orange-500 animate-pulse" />
              </div>
              <span className="text-2xl font-black text-gray-900 dark:text-white block">14 Exams</span>
              <span className="text-[10px] text-emerald-600 font-bold block">8 Morning • 6 Evening</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-1 hover:border-emerald-300 transition-all">
              <div className="flex items-center justify-between text-gray-500">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">Total Students</span>
                <Users className="w-4 h-4 text-emerald-500" />
              </div>
              <span className="text-2xl font-black text-gray-900 dark:text-white block">15,420</span>
              <span className="text-[10px] text-emerald-600 font-bold block">12,850 Checked In (83.3%)</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-1 hover:border-blue-300 transition-all">
              <div className="flex items-center justify-between text-gray-500">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">Teachers On Duty</span>
                <UserCheck className="w-4 h-4 text-blue-500" />
              </div>
              <span className="text-2xl font-black text-gray-900 dark:text-white block">48 Active</span>
              <span className="text-[10px] text-gray-500 font-bold block">4 Completed • 2 Absent</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-1 hover:border-purple-300 transition-all">
              <div className="flex items-center justify-between text-gray-500">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">Rooms Allocated</span>
                <Landmark className="w-4 h-4 text-purple-500" />
              </div>
              <span className="text-2xl font-black text-gray-900 dark:text-white block">40 / 68</span>
              <span className="text-[10px] text-purple-600 font-bold block">28 Rooms Available</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-1 hover:border-rose-300 transition-all">
              <div className="flex items-center justify-between text-gray-500">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">QR Verification</span>
                <QrCode className="w-4 h-4 text-rose-500" />
              </div>
              <span className="text-2xl font-black text-gray-900 dark:text-white block">99.4% Pass</span>
              <span className="text-[10px] text-emerald-600 font-bold block">12,390 Scans Verified</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-1 hover:border-amber-300 transition-all">
              <div className="flex items-center justify-between text-gray-500">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">Attendance Rate</span>
                <CheckCircle2 className="w-4 h-4 text-amber-500" />
              </div>
              <span className="text-2xl font-black text-gray-900 dark:text-white block">98.2%</span>
              <span className="text-[10px] text-gray-500 font-bold block">342 Leave/Absent</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-1 hover:border-rose-400 transition-all">
              <div className="flex items-center justify-between text-gray-500">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">Incidents Today</span>
                <AlertOctagon className="w-4 h-4 text-rose-500" />
              </div>
              <span className="text-2xl font-black text-rose-600 dark:text-rose-400 block">5 Cases</span>
              <span className="text-[10px] text-gray-500 font-bold block">1 Pending • 4 Resolved</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-1 hover:border-indigo-300 transition-all">
              <div className="flex items-center justify-between text-gray-500">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">Pending Reports</span>
                <FileSpreadsheet className="w-4 h-4 text-indigo-500" />
              </div>
              <span className="text-2xl font-black text-gray-900 dark:text-white block">2 Reports</span>
              <span className="text-[10px] text-gray-500 font-bold block">Duty & QR Verification</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-1 hover:border-teal-300 transition-all">
              <div className="flex items-center justify-between text-gray-500">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">Completed / Cancelled</span>
                <Award className="w-4 h-4 text-teal-500" />
              </div>
              <span className="text-2xl font-black text-gray-900 dark:text-white block">4 Fin / 0 Can</span>
              <span className="text-[10px] text-emerald-600 font-bold block">Zero Cancellations</span>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs space-y-1 hover:border-emerald-400 transition-all">
              <div className="flex items-center justify-between text-gray-500">
                <span className="text-[10px] font-extrabold uppercase tracking-wider">System Health</span>
                <Cpu className="w-4 h-4 text-emerald-500 animate-pulse" />
              </div>
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 block">100% SLA</span>
              <span className="text-[10px] text-emerald-600 font-bold block">10/10 Microservices OK</span>
            </div>

          </div>

          {/* Quick Shortcuts & Live Feed */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Live Exam Shifts Overview */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-3">
                <h3 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-orange-600" />
                  Live Shift Matrix & Exam Status
                </h3>
                <span className="text-xs font-bold text-orange-600 bg-orange-50 dark:bg-orange-950 px-2.5 py-1 rounded-xl">
                  Morning Shift Active
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  { course: 'CS-301 Algorithms & Complexity', hall: 'Academic Block - Room 201', time: '09:00 AM - 12:00 PM', count: '40 Students', invigilator: 'Dr. M. Asif', status: 'IN PROGRESS', progress: 65 },
                  { course: 'SE-402 Software Requirements', hall: 'Academic Block - Room 302', time: '09:00 AM - 12:00 PM', count: '38 Students', invigilator: 'Prof. S. Khan', status: 'IN PROGRESS', progress: 70 },
                  { course: 'EE-201 Circuits & Networks II', hall: 'Academic Block - Room 401', time: '09:00 AM - 12:00 PM', count: '35 Students', invigilator: 'Dr. Tariq Mahmood', status: 'IN PROGRESS', progress: 50 },
                  { course: 'ME-101 Engineering Dynamics', hall: 'Academic Block - Room 502', time: '09:00 AM - 12:00 PM', count: '32 Students', invigilator: 'Engr. A. Raza', status: 'IN PROGRESS', progress: 60 }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700/80 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-extrabold text-xs text-orange-600 dark:text-orange-400">{item.course}</span>
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-[10px] rounded-md">
                        {item.status}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-gray-900 dark:text-white">{item.hall}</div>
                    <div className="text-[11px] text-gray-500 font-medium space-y-0.5">
                      <p>Shift: {item.time}</p>
                      <p>Students Seated: <strong>{item.count}</strong> | Invigilator: <strong>{item.invigilator}</strong></p>
                    </div>
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-[10px] text-gray-500 font-bold">
                        <span>Elapsed Time</span>
                        <span>{item.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 rounded-full" style={{ width: `${item.progress}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action Drawer */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-3">
                <Zap className="w-5 h-5 text-orange-600" />
                Controller Quick Actions
              </h3>

              <div className="space-y-2.5">
                <button 
                  onClick={() => setActiveMainTab('actions')}
                  className="w-full p-3 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl font-bold text-xs hover:from-orange-500 hover:to-amber-500 transition-all flex items-center justify-between shadow-md cursor-pointer"
                >
                  <span className="flex items-center gap-2"><Award className="w-4 h-4" /> Generate Seat Allocations</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button 
                  onClick={() => setActiveMainTab('notifications')}
                  className="w-full p-3 bg-slate-100 dark:bg-slate-800 text-gray-900 dark:text-white rounded-xl font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center justify-between border border-gray-200 dark:border-slate-700 cursor-pointer"
                >
                  <span className="flex items-center gap-2"><Bell className="w-4 h-4 text-orange-500" /> Dispatch Emergency Broadcast</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button 
                  onClick={() => setActiveMainTab('reports')}
                  className="w-full p-3 bg-slate-100 dark:bg-slate-800 text-gray-900 dark:text-white rounded-xl font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center justify-between border border-gray-200 dark:border-slate-700 cursor-pointer"
                >
                  <span className="flex items-center gap-2"><FileSpreadsheet className="w-4 h-4 text-emerald-500" /> Download Master Attendance PDF</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button 
                  onClick={() => setActiveMainTab('ai')}
                  className="w-full p-3 bg-slate-100 dark:bg-slate-800 text-gray-900 dark:text-white rounded-xl font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center justify-between border border-gray-200 dark:border-slate-700 cursor-pointer"
                >
                  <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-purple-500" /> Ask CoE AI Command Assistant</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: LIVE CAMPUS MAP */}
      {activeMainTab === 'map' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <Building className="w-6 h-6 text-orange-600" />
                Live Academic Block Digital Twin
              </h2>
              <p className="text-xs text-gray-500">
                Interactive hall monitoring across floors with real-time seat matrices, QR verification rates, and invigilator rosters.
              </p>
            </div>

            {/* Block Selector */}
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-slate-800 p-1.5 rounded-2xl text-xs font-bold">
              {(['Academic', 'Khalid', 'Laboratory', 'Administrative'] as const).map(blk => (
                <button
                  key={blk}
                  onClick={() => setSelectedBlock(blk)}
                  className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                    selectedBlock === blk 
                      ? 'bg-orange-600 text-white shadow-md' 
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900'
                  }`}
                >
                  {blk} Block {blk === 'Academic' ? '(EXAM HALLS)' : ''}
                </button>
              ))}
            </div>
          </div>

          {/* 3D Campus Navigation Breadcrumbs */}
          <div className="bg-slate-900 text-white p-3.5 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-bold shadow-inner">
            <div className="flex items-center gap-2">
              <span className="text-gray-400 font-extrabold uppercase tracking-wider text-[10px]">3D Campus Navigation:</span>
              <span className="px-2.5 py-1 bg-slate-800 text-orange-400 rounded-lg border border-slate-700 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> NUTECH Main Campus
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
              <span className="px-2.5 py-1 bg-slate-800 text-amber-400 rounded-lg border border-slate-700 flex items-center gap-1">
                <Building className="w-3.5 h-3.5" /> {selectedBlock} Block
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
              <span className="px-2.5 py-1 bg-orange-600 text-white rounded-lg shadow-xs">
                Floor {selectedFloor}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px]">
              <span className="flex items-center gap-1 text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> 🟢 Normal</span>
              <span className="flex items-center gap-1 text-amber-400"><span className="w-2 h-2 rounded-full bg-amber-500"></span> 🟡 Starting</span>
              <span className="flex items-center gap-1 text-orange-400"><span className="w-2 h-2 rounded-full bg-orange-500"></span> 🟠 Warning</span>
              <span className="flex items-center gap-1 text-rose-400"><span className="w-2 h-2 rounded-full bg-rose-500"></span> 🔴 Incident</span>
              <span className="flex items-center gap-1 text-gray-400"><span className="w-2 h-2 rounded-full bg-gray-400"></span> ⚪ Empty</span>
            </div>
          </div>

          {selectedBlock !== 'Academic' ? (
            <div className="p-12 text-center bg-gray-50 dark:bg-slate-800/40 rounded-3xl border border-dashed border-gray-300 dark:border-slate-700 space-y-3">
              <Building className="w-12 h-12 text-gray-400 mx-auto" />
              <h3 className="text-base font-bold text-gray-900 dark:text-white">{selectedBlock} Block Status: Inactive for Exams</h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                Examinations are currently consolidated in the Academic Block for maximum security and QR monitoring.
              </p>
              <button
                onClick={() => setSelectedBlock('Academic')}
                className="px-4 py-2 bg-orange-600 text-white font-bold text-xs rounded-xl hover:bg-orange-500 transition-all"
              >
                Switch to Academic Block
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Floor Tabs Selector */}
              <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 dark:border-slate-800 pb-3">
                <span className="text-xs font-bold text-gray-500 mr-2">Select Floor:</span>
                {[
                  { floor: 2, label: 'Second Floor (Rooms 201-210)' },
                  { floor: 3, label: 'Third Floor (Rooms 301-310)' },
                  { floor: 4, label: 'Fourth Floor (Rooms 401-410)' },
                  { floor: 5, label: 'Fifth Floor (Rooms 501-510)' },
                  { floor: 6, label: 'Sixth Floor (Rooms 601-610)' }
                ].map(flr => (
                  <button
                    key={flr.floor}
                    onClick={() => setSelectedFloor(flr.floor)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedFloor === flr.floor
                        ? 'bg-slate-900 text-white dark:bg-orange-600 shadow-md'
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                    }`}
                  >
                    {flr.label}
                  </button>
                ))}
              </div>

              {/* Interactive Floor Room Grid */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-gray-900 dark:text-white">
                    Academic Block - Floor {selectedFloor} Examination Halls
                  </span>
                  <span className="text-gray-500 font-medium">Click any room for interactive seat map, teacher details, and attendance</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[
                    { roomNo: `Room ${selectedFloor}01`, cap: 60, present: 58, absent: 2, teacher: 'Dr. Muhammad Asif', status: 'Running Normally', statusColor: 'emerald', qrPercent: 99.1, timer: '01:42:10', course: 'Software Requirement Eng' },
                    { roomNo: `Room ${selectedFloor}02`, cap: 60, present: 55, absent: 5, teacher: 'Prof. Sarah Khan', status: 'Incident Reported', statusColor: 'rose', qrPercent: 95.0, timer: '01:42:10', course: 'Design & Analysis of Algorithms' },
                    { roomNo: `Room ${selectedFloor}03`, cap: 60, present: 60, absent: 0, teacher: 'Dr. Tariq Mahmood', status: 'Running Normally', statusColor: 'emerald', qrPercent: 100.0, timer: '01:42:10', course: 'Linear Circuit Analysis II' },
                    { roomNo: `Room ${selectedFloor}04`, cap: 60, present: 52, absent: 8, teacher: 'Engr. Hassan Raza', status: 'Warning', statusColor: 'orange', qrPercent: 91.5, timer: '01:42:10', course: 'Intro to Artificial Intelligence' },
                    { roomNo: `Room ${selectedFloor}05`, cap: 60, present: 45, absent: 15, teacher: 'Dr. Sara Mahmood', status: 'Starting Soon', statusColor: 'amber', qrPercent: 88.0, timer: '01:58:00', course: 'Database Management Systems' },
                    { roomNo: `Room ${selectedFloor}06`, cap: 60, present: 0, absent: 0, teacher: 'Unassigned (Shift 2)', status: 'Empty', statusColor: 'gray', qrPercent: 0, timer: '00:00:00', course: 'Evening Shift Reserved' },
                    { roomNo: `Room ${selectedFloor}07`, cap: 60, present: 59, absent: 1, teacher: 'Prof. Bilal Ahmed', status: 'Running Normally', statusColor: 'emerald', qrPercent: 98.3, timer: '01:42:10', course: 'Object Oriented Programming' },
                    { roomNo: `Room ${selectedFloor}08`, cap: 60, present: 0, absent: 0, teacher: 'Unassigned (Shift 2)', status: 'Empty', statusColor: 'gray', qrPercent: 0, timer: '00:00:00', course: 'Evening Shift Reserved' }
                  ].map((rm, rIdx) => {
                    const remainingSeats = rm.cap - rm.present;
                    return (
                      <div
                        key={rIdx}
                        onClick={() => setSelectedRoomModal(rm)}
                        className={`p-4 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border transition-all cursor-pointer space-y-3 group shadow-xs hover:shadow-lg ${
                          rm.statusColor === 'emerald' ? 'border-emerald-300 dark:border-emerald-800/60 hover:border-emerald-500' :
                          rm.statusColor === 'rose' ? 'border-rose-300 dark:border-rose-800/60 hover:border-rose-500 animate-pulse' :
                          rm.statusColor === 'orange' ? 'border-orange-300 dark:border-orange-800/60 hover:border-orange-500' :
                          rm.statusColor === 'amber' ? 'border-amber-300 dark:border-amber-800/60 hover:border-amber-500' :
                          'border-gray-200 dark:border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-black text-sm text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors flex items-center gap-1.5">
                            <span className={`w-2.5 h-2.5 rounded-full ${
                              rm.statusColor === 'emerald' ? 'bg-emerald-500' :
                              rm.statusColor === 'rose' ? 'bg-rose-500' :
                              rm.statusColor === 'orange' ? 'bg-orange-500' :
                              rm.statusColor === 'amber' ? 'bg-amber-500' : 'bg-gray-400'
                            }`} />
                            {rm.roomNo}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                            rm.statusColor === 'emerald' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                            rm.statusColor === 'rose' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
                            rm.statusColor === 'orange' ? 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300' :
                            rm.statusColor === 'amber' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                            'bg-gray-200 text-gray-700 dark:bg-slate-700 dark:text-gray-300'
                          }`}>
                            {rm.status}
                          </span>
                        </div>

                        <div className="text-[11px] text-gray-600 dark:text-gray-300 space-y-1 font-medium">
                          <p className="truncate text-gray-900 dark:text-white font-bold">{rm.course}</p>
                          <p>Invigilator: <strong>{rm.teacher}</strong></p>
                          <div className="flex justify-between pt-1 text-[10px]">
                            <span>Capacity: <strong>{rm.cap}</strong></span>
                            <span>Present: <strong className="text-emerald-600">{rm.present}</strong></span>
                            <span>Absent: <strong className="text-rose-600">{rm.absent}</strong></span>
                          </div>
                          <div className="flex justify-between text-[10px]">
                            <span>Remaining: <strong className="text-blue-600">{remainingSeats} seats</strong></span>
                            <span>QR Pass: <strong className="text-purple-600">{rm.qrPercent}%</strong></span>
                          </div>
                        </div>

                        <div className="space-y-1 pt-1 border-t border-gray-200 dark:border-slate-700/60">
                          <div className="flex justify-between text-[10px] font-bold text-gray-500">
                            <span>Timer: {rm.timer}</span>
                            <span>Occupancy: {Math.round((rm.present / rm.cap) * 100)}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${
                              rm.statusColor === 'rose' ? 'bg-rose-500' : 'bg-orange-500'
                            }`} style={{ width: `${(rm.present / rm.cap) * 100}%` }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* ROOM DETAIL MODAL POPUP */}
          {selectedRoomModal && (
            <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
              <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full p-6 border border-gray-200 dark:border-slate-800 shadow-2xl space-y-5 my-8">
                <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-3">
                  <div>
                    <h3 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-2">
                      <Building className="w-5 h-5 text-orange-600" />
                      {selectedRoomModal.roomNo} - Academic Block Floor {selectedFloor}
                    </h3>
                    <p className="text-xs text-gray-500">Course: {selectedRoomModal.course} | Invigilator: {selectedRoomModal.teacher}</p>
                  </div>
                  <button
                    onClick={() => setSelectedRoomModal(null)}
                    className="p-2 text-gray-400 hover:text-white hover:bg-slate-800 rounded-xl cursor-pointer"
                  >
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                  <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700">
                    <span className="text-[10px] text-gray-500 uppercase block font-bold">Total Capacity</span>
                    <span className="text-xl font-black text-gray-900 dark:text-white">{selectedRoomModal.cap} Seats</span>
                  </div>
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800">
                    <span className="text-[10px] text-emerald-600 uppercase block font-bold">Students Present</span>
                    <span className="text-xl font-black text-emerald-600">{selectedRoomModal.present} Seated</span>
                  </div>
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-200 dark:border-rose-800">
                    <span className="text-[10px] text-rose-600 uppercase block font-bold">Students Absent</span>
                    <span className="text-xl font-black text-rose-600">{selectedRoomModal.absent} Absent</span>
                  </div>
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-200 dark:border-blue-800">
                    <span className="text-[10px] text-blue-600 uppercase block font-bold">QR Verification</span>
                    <span className="text-xl font-black text-blue-600">{selectedRoomModal.qrPercent}% Verified</span>
                  </div>
                </div>

                {/* Interactive 60-Seat Grid */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-extrabold text-gray-700 dark:text-gray-300">Interactive 60-Seat Hall Grid:</span>
                    <span className="text-gray-500 text-[11px]">🟢 Present | ⚪ Empty | 🔴 Incident/Absent</span>
                  </div>
                  <div className="grid grid-cols-10 gap-1.5 p-4 bg-slate-900 rounded-2xl border border-slate-800 max-h-56 overflow-y-auto">
                    {Array.from({ length: selectedRoomModal.cap }).map((_, sIdx) => {
                      const isPresent = sIdx < selectedRoomModal.present;
                      const isAbsent = sIdx >= selectedRoomModal.present && sIdx < (selectedRoomModal.present + selectedRoomModal.absent);
                      return (
                        <div
                          key={sIdx}
                          title={`Seat ${sIdx + 1}: ${isPresent ? 'Present' : isAbsent ? 'Absent' : 'Vacant'}`}
                          className={`p-1 text-[9px] font-mono text-center rounded-md font-extrabold cursor-pointer transition-all ${
                            isPresent 
                              ? 'bg-emerald-500 text-white shadow-xs hover:scale-105' 
                              : isAbsent
                              ? 'bg-rose-600 text-white hover:scale-105'
                              : 'bg-slate-800 text-gray-500 hover:bg-slate-700'
                          }`}
                        >
                          S{sIdx + 1}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Teacher & Attendance Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-gray-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-gray-200 dark:border-slate-700">
                  <div>
                    <h4 className="font-extrabold text-gray-900 dark:text-white mb-1">Invigilator Profile</h4>
                    <p className="text-gray-600 dark:text-gray-300">Name: <strong>{selectedRoomModal.teacher}</strong></p>
                    <p className="text-gray-600 dark:text-gray-300">Duty Status: <strong className="text-emerald-600">Active Duty Checked-In</strong></p>
                    <p className="text-gray-600 dark:text-gray-300">Scanner Device: <strong>CoE Handheld Node #04</strong></p>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900 dark:text-white mb-1">Exam & Attendance Summary</h4>
                    <p className="text-gray-600 dark:text-gray-300">Shift Timer Remaining: <strong>{selectedRoomModal.timer}</strong></p>
                    <p className="text-gray-600 dark:text-gray-300">Remaining Seats: <strong>{selectedRoomModal.cap - selectedRoomModal.present} Available</strong></p>
                    <p className="text-gray-600 dark:text-gray-300">Incident Flag: <strong>{selectedRoomModal.status}</strong></p>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setSelectedRoomModal(null);
                      showToast(`Generated PDF Attendance Roster for ${selectedRoomModal.roomNo}`);
                    }}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" /> Print Hall Sheet
                  </button>
                  <button
                    onClick={() => setSelectedRoomModal(null)}
                    className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB 3: LIVE EXAMINATION MONITOR */}
      {activeMainTab === 'exams' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <Shield className="w-6 h-6 text-orange-600" />
                Live Examination Monitor & Shift Schedule
              </h2>
              <p className="text-xs text-gray-500">
                Track running, upcoming, completed, delayed, and cancelled examination shifts.
              </p>
            </div>

            <div className="bg-orange-50 dark:bg-orange-950/40 px-4 py-2 rounded-2xl border border-orange-200 dark:border-orange-800 text-xs font-bold text-orange-600 dark:text-orange-400">
              Shift Time Remaining: {timeLeft}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exams.map((ex, eIdx) => (
              <div key={ex.id || eIdx} className="p-4 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-orange-600 dark:text-orange-400 uppercase">{ex.courseCode}</span>
                    <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">{ex.courseName}</h4>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-[10px] rounded-lg">
                    RUNNING
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-300 font-medium">
                  <p>Department: <strong>{ex.department}</strong></p>
                  <p>Semester: <strong>Semester {ex.semester}</strong></p>
                  <p>Exam Date: <strong>{ex.date}</strong></p>
                  <p>Time: <strong>{ex.time} ({ex.duration} mins)</strong></p>
                  <p>Total Seated: <strong>{ex.studentsCount} Students</strong></p>
                </div>

                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-[10px] text-gray-500 font-bold">
                    <span>Progress</span>
                    <span>65% Completed</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 rounded-full" style={{ width: '65%' }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: LIVE STUDENT MONITOR */}
      {activeMainTab === 'students' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <Users className="w-6 h-6 text-orange-600" />
                Live Student Check-In & Search Directory
              </h2>
              <p className="text-xs text-gray-500">
                Search candidates by Roll Number, Registration Number, Name, Department, or Section.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search Roll No, Reg No, Name..."
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <select
                value={studentDeptFilter}
                onChange={(e) => setStudentDeptFilter(e.target.value)}
                className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-xs font-bold rounded-xl px-3 py-2 cursor-pointer"
              >
                <option value="All">All Depts</option>
                <option value="Software Engineering">Software Eng</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Electrical Engineering">Electrical Eng</option>
                <option value="Mechanical Engineering">Mechanical Eng</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 dark:bg-slate-800/80 text-gray-500 font-extrabold uppercase text-[10px] border-b border-gray-200 dark:border-slate-700">
                <tr>
                  <th className="p-3">Roll Number</th>
                  <th className="p-3">Student Name</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Semester / Sec</th>
                  <th className="p-3">Assigned Room</th>
                  <th className="p-3">QR Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                {filteredStudents.slice(0, 10).map((st, idx) => (
                  <tr key={st.id || idx} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-3 font-mono font-bold text-orange-600 dark:text-orange-400">{st.rollNumber}</td>
                    <td className="p-3 font-extrabold text-gray-900 dark:text-white">{st.name}</td>
                    <td className="p-3 font-medium text-gray-600 dark:text-gray-300">{st.department}</td>
                    <td className="p-3 font-medium">Sem {st.semester} - {st.section}</td>
                    <td className="p-3 font-bold text-gray-900 dark:text-white">Room 302 (Seat A-0{idx+1})</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-[10px] rounded-md">
                        QR VERIFIED
                      </span>
                    </td>
                    <td className="p-3">
                      <button 
                        onClick={() => showToast(`Manually issued pass for ${st.name}`)}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white font-bold text-[10px] rounded-lg cursor-pointer"
                      >
                        Verify
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: LIVE TEACHER MONITOR */}
      {activeMainTab === 'teachers' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <UserCheck className="w-6 h-6 text-orange-600" />
                Live Invigilator & Faculty Duty Roster
              </h2>
              <p className="text-xs text-gray-500">
                Track assigned invigilators, floor supervision duties, and completion timelines.
              </p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Teacher..."
                value={teacherSearch}
                onChange={(e) => setTeacherSearch(e.target.value)}
                className="pl-9 pr-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTeachers.map((tc, tIdx) => (
              <div key={tc.id || tIdx} className="p-4 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-extrabold text-sm text-gray-900 dark:text-white">{tc.name}</span>
                  <span className={`px-2 py-0.5 rounded font-extrabold text-[10px] ${
                    tc.availability === 'Available' || tc.availability === 'Busy'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                  }`}>
                    {tc.availability === 'Busy' ? 'ON DUTY' : tc.availability.toUpperCase()}
                  </span>
                </div>

                <div className="text-xs text-gray-500 font-medium space-y-1">
                  <p>Department: <strong>{tc.department}</strong></p>
                  <p>Assigned Location: <strong>Academic Block - Room 302</strong></p>
                  <p>Duties Assigned: <strong>{tc.assignedDuties} / {tc.maxDuties}</strong></p>
                </div>

                <button
                  onClick={() => showToast(`Sent duty reminder SMS & WhatsApp to ${tc.name}`)}
                  className="w-full mt-2 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Ping Invigilator
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: INCIDENT COMMAND CENTER */}
      {activeMainTab === 'incidents' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <AlertOctagon className="w-6 h-6 text-orange-600" />
                Real-Time Incident Command Center
              </h2>
              <p className="text-xs text-gray-500">
                Log, prioritize, and dispatch resolution officers for cheating cases, medical emergencies, or tech glitches.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-500">Filter Category:</span>
              <select
                value={incidentCategory}
                onChange={(e) => setIncidentCategory(e.target.value)}
                className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-xs font-bold rounded-xl px-3 py-1.5 cursor-pointer"
              >
                <option value="All">All Categories</option>
                <option value="Cheating">Cheating</option>
                <option value="Medical Emergency">Medical Emergency</option>
                <option value="Power Failure">Power Failure</option>
                <option value="Wrong Room">Wrong Room</option>
                <option value="Technical Issue">Technical Issue</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {incidentsList
              .filter(inc => incidentCategory === 'All' || inc.type === incidentCategory)
              .map((inc) => (
                <div key={inc.id} className="p-4 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        inc.priority === 'High' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {inc.priority} PRIORITY
                      </span>
                      <span className="font-extrabold text-sm text-gray-900 dark:text-white">{inc.type} - {inc.room} ({inc.floor})</span>
                      <span className="text-xs font-mono text-gray-400">[{inc.id}]</span>
                    </div>

                    <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">{inc.details}</p>

                    <div className="text-[11px] text-gray-500 flex flex-wrap gap-3 font-medium">
                      <span>Affected: <strong>{inc.student}</strong></span>
                      <span>Assigned Officer: <strong>{inc.officer}</strong></span>
                      <span>Time: <strong>{inc.time}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {inc.status === 'Pending' ? (
                      <button
                        onClick={() => {
                          setIncidentsList(incidentsList.map(i => i.id === inc.id ? { ...i, status: 'Resolved' } : i));
                          showToast(`Incident ${inc.id} marked as RESOLVED`);
                        }}
                        className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                      >
                        Resolve Case
                      </button>
                    ) : (
                      <span className="px-3 py-1.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-xs rounded-xl flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> RESOLVED
                      </span>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* TAB 7: SMART NOTIFICATION CENTER */}
      {activeMainTab === 'notifications' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <Bell className="w-6 h-6 text-orange-600" />
              Smart Multi-Channel Broadcast Center
            </h2>
            <p className="text-xs text-gray-500">
              Dispatch real-time announcements, emergency alerts, or schedule shifts via In-App, Email, and WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Form */}
            <form onSubmit={handleSendNotification} className="space-y-4 bg-gray-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-gray-200 dark:border-slate-700">
              <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Compose Broadcast Announcement</h3>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 dark:text-gray-300">Target Recipient Group</label>
                <select
                  value={notifTargetGroup}
                  onChange={(e) => setNotifTargetGroup(e.target.value)}
                  className="w-full p-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold"
                >
                  <option value="All Students">All Students (15,420 Candidates)</option>
                  <option value="Morning Shift Students">Morning Shift Students Only (12,850)</option>
                  <option value="All Teachers">All Teachers & Invigilators (52)</option>
                  <option value="Department Specific">Department Specific</option>
                </select>
              </div>

              <div className="flex gap-4 text-xs font-bold">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={channelInApp} onChange={(e) => setChannelInApp(e.target.checked)} className="rounded text-orange-600" />
                  In-App Banner
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={channelEmail} onChange={(e) => setChannelEmail(e.target.checked)} className="rounded text-orange-600" />
                  Email Gateway
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={channelWhatsApp} onChange={(e) => setChannelWhatsApp(e.target.checked)} className="rounded text-orange-600" />
                  WhatsApp Bridge
                </label>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 dark:text-gray-300">Broadcast Message</label>
                <textarea
                  rows={4}
                  placeholder="Type official CoE announcement..."
                  value={notifMessage}
                  onChange={(e) => setNotifMessage(e.target.value)}
                  className="w-full p-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Dispatch Multi-Channel Broadcast Now
              </button>
            </form>

            {/* Log History */}
            <div className="space-y-3">
              <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Recent Dispatch History</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {notifHistory.map((nh) => (
                  <div key={nh.id} className="p-3.5 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-1.5 text-xs">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-orange-600 dark:text-orange-400">{nh.target}</span>
                      <span className="text-[10px] text-emerald-600 font-extrabold bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                        {nh.status}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">{nh.message}</p>
                    <div className="text-[10px] text-gray-400 flex justify-between pt-1 border-t border-gray-100 dark:border-slate-700">
                      <span>Channels: {nh.channel}</span>
                      <span>{nh.sentAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 8: SYSTEM HEALTH */}
      {activeMainTab === 'health' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <Cpu className="w-6 h-6 text-orange-600" />
                Infrastructure System Health Telemetry
              </h2>
              <p className="text-xs text-gray-500">
                10 Core Microservices operating under SLA 99.99%.
              </p>
            </div>

            <button
              onClick={() => onNavigate('System Health')}
              className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
            >
              Open Full Health Dashboard
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-medium">
            <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-1">
              <span className="text-[10px] text-gray-500 font-bold uppercase">CPU Load</span>
              <span className="text-2xl font-black text-gray-900 dark:text-white block">14%</span>
              <span className="text-[10px] text-emerald-600 font-bold">Optimal Range</span>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-1">
              <span className="text-[10px] text-gray-500 font-bold uppercase">RAM Memory</span>
              <span className="text-2xl font-black text-gray-900 dark:text-white block">2.4 / 16 GB</span>
              <span className="text-[10px] text-emerald-600 font-bold">85% Available</span>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-1">
              <span className="text-[10px] text-gray-500 font-bold uppercase">Database Engine</span>
              <span className="text-2xl font-black text-emerald-600 block">3.8 ms</span>
              <span className="text-[10px] text-emerald-600 font-bold">Latency Normal</span>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-1">
              <span className="text-[10px] text-gray-500 font-bold uppercase">Backup Status</span>
              <span className="text-2xl font-black text-emerald-600 block">SUCCESS</span>
              <span className="text-[10px] text-gray-500 font-bold">Today, 04:00 AM</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 9: REPORT CENTER */}
      {activeMainTab === 'reports' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <FileSpreadsheet className="w-6 h-6 text-orange-600" />
              CoE Master Report Center
            </h2>
            <p className="text-xs text-gray-500">
              Generate official university examination reports with one-click exports.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { name: 'Master Attendance Report', desc: 'Complete student check-in, late arrivals, and absence list.' },
              { name: 'Seat Allocation Master Report', desc: 'Room-wise student seating matrix and roll numbers.' },
              { name: 'Teacher Duty Report', desc: 'Invigilator shift assignments and attendance compliance.' },
              { name: 'Incident Summary Report', desc: 'Detailed log of cheating, medical, and room routing cases.' },
              { name: 'Room Utilization Report', desc: 'Occupancy statistics and seat capacity telemetry.' },
              { name: 'QR Verification Audit Report', desc: 'Crypto QR scan validation and duplicate attempt log.' }
            ].map((rep, idx) => (
              <div key={idx} className="p-4 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-3 flex flex-col justify-between">
                <div className="space-y-1">
                  <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">{rep.name}</h4>
                  <p className="text-xs text-gray-500">{rep.desc}</p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-gray-200 dark:border-slate-700">
                  <button onClick={() => handleExport('pdf')} className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-[11px] rounded-xl transition-all cursor-pointer">
                    PDF
                  </button>
                  <button onClick={() => handleExport('csv')} className="flex-1 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-[11px] rounded-xl transition-all cursor-pointer">
                    Excel/CSV
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 10: ANALYTICS */}
      {activeMainTab === 'analytics' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-orange-600" />
              Enterprise Analytics & Attendance Metrics
            </h2>
            <p className="text-xs text-gray-500">
              Visual telemetry charts for campus floor usage, attendance trends, and invigilator workload.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Floor Usage */}
            <div className="p-5 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-3">
              <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Academic Block Floor Usage %</h3>
              <div className="space-y-2 text-xs">
                {[
                  { floor: 'Floor 2', pct: 85, color: 'bg-emerald-500' },
                  { floor: 'Floor 3', pct: 100, color: 'bg-orange-500' },
                  { floor: 'Floor 4', pct: 83, color: 'bg-emerald-500' },
                  { floor: 'Floor 5', pct: 40, color: 'bg-blue-500' },
                  { floor: 'Floor 6', pct: 20, color: 'bg-purple-500' }
                ].map((f, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between font-bold text-gray-700 dark:text-gray-300">
                      <span>{f.floor}</span>
                      <span>{f.pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className={`h-full ${f.color} rounded-full`} style={{ width: `${f.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Attendance */}
            <div className="p-5 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-3">
              <h3 className="font-extrabold text-sm text-gray-900 dark:text-white">Department Student Attendance Rate</h3>
              <div className="space-y-2 text-xs">
                {[
                  { dept: 'Software Engineering', rate: 99.1, color: 'bg-emerald-500' },
                  { dept: 'Computer Science', rate: 98.4, color: 'bg-emerald-500' },
                  { dept: 'Electrical Engineering', rate: 97.2, color: 'bg-blue-500' },
                  { dept: 'Mechanical Engineering', rate: 96.8, color: 'bg-purple-500' }
                ].map((d, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between font-bold text-gray-700 dark:text-gray-300">
                      <span>{d.dept}</span>
                      <span>{d.rate}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div className={`h-full ${d.color} rounded-full`} style={{ width: `${d.rate}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 11: QUICK ACTIONS */}
      {activeMainTab === 'actions' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <Zap className="w-6 h-6 text-orange-600" />
              One-Click Executive Actions
            </h2>
            <p className="text-xs text-gray-500">
              Trigger high-priority workflows and automated processes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { title: 'Generate Seat Allocation', desc: 'Auto-allocate 15,420 students into available halls.', icon: Award, action: () => showToast('Generated Master Seat Allocation Plan successfully!') },
              { title: 'Publish Timetable', desc: 'Publish approved shift timetable to student portals.', icon: Calendar, action: () => showToast('Timetable published to all student portals!') },
              { title: 'Emergency Broadcast (SOS)', desc: 'Send urgent alert to all invigilators on duty.', icon: AlertTriangle, action: () => showToast('Emergency broadcast triggered!') },
              { title: 'Download Cloud Backup', desc: 'Create real-time snapshot of seating database.', icon: HardDrive, action: () => showToast('Cloud database backup snapshot downloaded.') },
              { title: 'View Telemetry Audit Logs', desc: 'Inspect system access and admin changes.', icon: Terminal, action: () => setActiveMainTab('audit') },
              { title: 'Launch AI Assistant', desc: 'Get intelligent answers regarding room bottlenecks.', icon: Sparkles, action: () => setActiveMainTab('ai') }
            ].map((act, idx) => {
              const Icon = act.icon;
              return (
                <div key={idx} className="p-4 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-3 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-orange-600">
                      <Icon className="w-5 h-5" />
                      <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">{act.title}</h4>
                    </div>
                    <p className="text-xs text-gray-500">{act.desc}</p>
                  </div>

                  <button
                    onClick={act.action}
                    className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Execute Action
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 12: AUDIT LOGS */}
      {activeMainTab === 'audit' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <Terminal className="w-6 h-6 text-orange-600" />
              Administrative Audit Logs
            </h2>
            <p className="text-xs text-gray-500">
              Immutable telemetry log tracking logins, seat allocations, timetable edits, and QR scans.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            {activities.map((act) => (
              <div key={act.id} className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-700 flex justify-between items-center">
                <div>
                  <span className="font-bold text-gray-900 dark:text-white">{act.message}</span>
                  <span className="text-gray-400 block text-[10px]">Triggered by: {act.user}</span>
                </div>
                <span className="text-gray-400 font-mono text-[10px]">{act.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 13: AI COMMAND ASSISTANT */}
      {activeMainTab === 'ai' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-600" />
              CoE AI Command Assistant
            </h2>
            <p className="text-xs text-gray-500">
              Ask natural language queries regarding exam bottlenecks, room utilization, and incident resolution.
            </p>
          </div>

          <div className="space-y-4">
            
            {/* Quick Prompts */}
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              {[
                'How many exams are active?',
                'Which rooms are full?',
                'Which teachers are absent?',
                'Show all incidents',
                'Generate attendance report'
              ].map((qp, qIdx) => (
                <button
                  key={qIdx}
                  onClick={() => handleAiAsk(qp)}
                  className="px-3 py-1.5 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 rounded-xl border border-purple-200 dark:border-purple-800 hover:bg-purple-100 transition-all cursor-pointer"
                >
                  {qp}
                </button>
              ))}
            </div>

            {/* Chat Box */}
            <div className="bg-gray-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-3 max-h-80 overflow-y-auto">
              {aiMessages.map((msg, mIdx) => (
                <div
                  key={mIdx}
                  className={`p-3 rounded-2xl text-xs space-y-1 ${
                    msg.role === 'assistant'
                      ? 'bg-purple-100 dark:bg-purple-950/80 text-purple-900 dark:text-purple-200 border border-purple-200 dark:border-purple-800'
                      : 'bg-slate-900 text-white ml-auto max-w-md'
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] opacity-75 font-bold">
                    <span>{msg.role === 'assistant' ? 'CoE AI Assistant' : 'You'}</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <p className="font-medium leading-relaxed">{msg.content}</p>
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ask CoE AI Assistant anything..."
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiAsk()}
                className="flex-1 p-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={() => handleAiAsk()}
                className="px-5 py-3 bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                Ask AI
              </button>
            </div>

          </div>
        </div>
      )}

      {/* TAB 14: EXAM REPLAY */}
      {activeMainTab === 'replay' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <Play className="w-6 h-6 text-orange-600 fill-orange-600" />
                Exam Replay: Today's Examination Timeline Simulation
              </h2>
              <p className="text-xs text-gray-500">
                Step back in time to audit and replay today's examination shift milestones, student entries, and incident responses.
              </p>
            </div>

            {/* Replay Controls */}
            <div className="flex items-center gap-2 bg-slate-900 text-white p-2 rounded-2xl text-xs font-bold shadow-md">
              <button
                onClick={() => setIsPlayingReplay(!isPlayingReplay)}
                className="px-3.5 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {isPlayingReplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                <span>{isPlayingReplay ? 'Pause Simulation' : 'Play Timeline'}</span>
              </button>

              <button
                onClick={() => {
                  setReplayStep(0);
                  setIsPlayingReplay(false);
                }}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-gray-300 rounded-xl cursor-pointer"
                title="Reset to 08:20 AM"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Timeline Milestones Slider Bar */}
          <div className="bg-slate-950 text-white p-6 rounded-3xl space-y-6 border border-slate-800 shadow-2xl">
            <div className="flex justify-between items-center text-xs font-extrabold text-gray-400">
              <span>Timeline Controls</span>
              <span className="text-orange-400 font-mono">Current Simulation Time: {[
                '08:20 AM - Invigilators Arrived',
                '08:35 AM - QR Verification Started',
                '08:50 AM - Students Entered Halls',
                '09:00 AM - Exam Officially Started',
                '10:15 AM - Incident Reported (Room 302)',
                '11:30 AM - Exam Shift Completed',
                '12:00 PM - Answer Sheets Vault Sealed'
              ][replayStep]}</span>
            </div>

            {/* Step Range Input Slider */}
            <input
              type="range"
              min={0}
              max={6}
              value={replayStep}
              onChange={(e) => setReplayStep(Number(e.target.value))}
              className="w-full accent-orange-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />

            {/* Timeline Milestones Node Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {[
                { step: 0, time: '08:20 AM', title: 'Teacher Arrived', icon: UserCheck, desc: '48 Teachers Briefed' },
                { step: 1, time: '08:35 AM', title: 'QR Scan Started', icon: QrCode, desc: 'Scanners Activated' },
                { step: 2, time: '08:50 AM', title: 'Students Entered', icon: Users, desc: '12,850 Seated' },
                { step: 3, time: '09:00 AM', title: 'Exam Started', icon: Play, desc: 'Papers Opened' },
                { step: 4, time: '10:15 AM', title: 'Incident Flagged', icon: AlertOctagon, desc: 'Room 302 Dispatched' },
                { step: 5, time: '11:30 AM', title: 'Exam Finished', icon: CheckCircle2, desc: 'Bell Rung' },
                { step: 6, time: '12:00 PM', title: 'Scripts Vaulted', icon: Lock, desc: 'CoE Sealed' }
              ].map((ms) => {
                const isCurrent = replayStep === ms.step;
                const isPassed = replayStep >= ms.step;
                const Icon = ms.icon;
                return (
                  <button
                    key={ms.step}
                    onClick={() => setReplayStep(ms.step)}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer space-y-1 ${
                      isCurrent 
                        ? 'bg-orange-600 text-white border-orange-400 shadow-lg scale-105' 
                        : isPassed 
                        ? 'bg-slate-900 text-emerald-400 border-slate-700 hover:border-slate-500' 
                        : 'bg-slate-900/50 text-gray-500 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    <span className="text-[10px] font-mono font-black opacity-80 block">{ms.time}</span>
                    <div className="flex items-center gap-1.5 font-bold text-xs text-white">
                      <Icon className="w-3.5 h-3.5" />
                      <span className="truncate">{ms.title}</span>
                    </div>
                    <span className="text-[9px] opacity-75 block">{ms.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Replay Simulation Live Telemetry Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-2">
              <span className="text-[10px] font-extrabold text-gray-500 uppercase">Simulated Student Check-In Rate</span>
              <div className="text-2xl font-black text-gray-900 dark:text-white">
                {[ '0%', '25%', '92%', '98.2%', '98.2%', '98.2%', '100%' ][replayStep]}
              </div>
              <p className="text-xs text-gray-500">Total verified entry passes at current timestamp.</p>
            </div>

            <div className="p-5 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-2">
              <span className="text-[10px] font-extrabold text-gray-500 uppercase">Simulated Invigilator Duty Status</span>
              <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {[ 'Briefing', 'Halls Deployed', 'Fully Stationed', 'Active Monitoring', '1 Incident Active', 'Script Collection', 'Duty Released' ][replayStep]}
              </div>
              <p className="text-xs text-gray-500">Real-time teacher presence status.</p>
            </div>

            <div className="p-5 bg-gray-50 dark:bg-slate-800/80 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-2">
              <span className="text-[10px] font-extrabold text-gray-500 uppercase">CoE Security Clearance</span>
              <div className="text-2xl font-black text-orange-600 dark:text-orange-400">
                {[ 'Pre-Exam Phase', 'Gates Open', 'Halls Sealed', 'Exam In Progress', 'Incident Handled', 'Shifts Concluded', 'Vault Secured' ][replayStep]}
              </div>
              <p className="text-xs text-gray-500">Security protocol status across Academic Block.</p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
