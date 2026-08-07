import React, { useState, useEffect } from 'react';
import { 
  Activity, Server, Database, Shield, Zap, RefreshCw, FileText, Download, Printer, 
  CheckCircle2, AlertTriangle, XCircle, Clock, Users, Building, Award, QrCode, 
  Bell, Cpu, HardDrive, Wifi, Lock, ShieldCheck, Search, Filter, ChevronRight, 
  Radio, BarChart3, AlertOctagon, FileSpreadsheet, Eye, ArrowUpRight, Check, Sparkles,
  HelpCircle, History, RotateCcw, Calendar, Layers, ShieldAlert, Laptop
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, Teacher, Room, Exam, RecentActivity } from '../types';

interface SystemHealthDashboardViewProps {
  students: Student[];
  teachers: Teacher[];
  rooms: Room[];
  exams: Exam[];
  activities: RecentActivity[];
  onNavigate?: (tab: string) => void;
  isModal?: boolean;
  onCloseModal?: () => void;
}

export default function SystemHealthDashboardView({
  students,
  teachers,
  rooms,
  exams,
  activities,
  onNavigate,
  isModal = false,
  onCloseModal
}: SystemHealthDashboardViewProps) {
  // Auto Refresh State
  const [refreshInterval, setRefreshInterval] = useState<number>(30); // 30s
  const [secondsToNextRefresh, setSecondsToNextRefresh] = useState<number>(30);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdatedTime, setLastUpdatedTime] = useState<string>('Just now');

  // Active Tab Filter within Health Dashboard
  const [activeTab, setActiveTab] = useState<'all' | 'services' | 'exams' | 'security' | 'incidents' | 'performance' | 'backups' | 'audit'>('all');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFloor, setSelectedFloor] = useState('All');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedBatch, setSelectedBatch] = useState('All');
  const [selectedSession, setSelectedSession] = useState('All');
  const [selectedDate, setSelectedDate] = useState('Today');

  // Live Timer Countdown for Exam Session
  const [sessionTimeLeft, setSessionTimeLeft] = useState('01:42:18');

  // Toast Notification state for actions
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Auto Refresh Countdown Timer Effect
  useEffect(() => {
    if (refreshInterval === 0) return;

    const timer = setInterval(() => {
      setSecondsToNextRefresh((prev) => {
        if (prev <= 1) {
          triggerManualRefresh();
          return refreshInterval;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [refreshInterval]);

  // Exam Countdown clock effect
  useEffect(() => {
    const clockTimer = setInterval(() => {
      const now = new Date();
      const hrs = String(1 - (now.getHours() % 2)).padStart(2, '0');
      const mins = String(59 - now.getMinutes()).padStart(2, '0');
      const secs = String(59 - now.getSeconds()).padStart(2, '0');
      setSessionTimeLeft(`${hrs}:${mins}:${secs}`);
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  const triggerManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setSecondsToNextRefresh(refreshInterval || 30);
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setLastUpdatedTime(`Updated at ${timeStr}`);
      showToast('System health telemetry refreshed successfully.');
    }, 800);
  };

  // Export handlers
  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Service,Status,Latency,Health,Last Checked\n"
      + "Database Engine,ONLINE,3.8 ms,100%,Just now\n"
      + "Core API Gateway,ONLINE,14 ms,99.9%,Just now\n"
      + "QR Verification Service,ONLINE,8 ms,100%,Just now\n"
      + "Email Gateway,ONLINE,110 ms,99.5%,Just now\n"
      + "WhatsApp Bridge,ONLINE,180 ms,98.8%,Just now\n"
      + "PDF Compiler,ONLINE,75 ms,99.7%,Just now\n"
      + "File Storage Bucket,ONLINE,22 ms,100%,Just now\n"
      + "Authentication Engine,ONLINE,6 ms,100%,Just now\n"
      + "Backup Snapshot Engine,ONLINE,5 ms,100%,Just now\n"
      + "Analytics Telemetry,ONLINE,12 ms,99.9%,Just now\n";
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `MenteX_System_Health_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('System health report downloaded as CSV');
  };

  const handleExportExcel = () => {
    handleExportCSV();
  };

  const handleDownloadPDF = () => {
    showToast('Generating official PDF System Health Report...');
    setTimeout(() => {
      window.print();
    }, 600);
  };

  // Mock System Services Data
  const servicesData = [
    { name: 'Database Status', desc: 'Primary PostgreSQL / Firestore Cluster', status: 'ONLINE', latency: '3.8 ms', health: 100, icon: Database, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'Backend API Status', desc: 'Core REST & Gateway Microservices', status: 'ONLINE', latency: '14 ms', health: 99.9, icon: Server, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'QR Verification Service', desc: 'Crypto QR Verification Engine', status: 'ONLINE', latency: '8 ms', health: 100, icon: QrCode, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'Email Service', desc: 'SMTP Relay & Transactional Gateway', status: 'ONLINE', latency: '110 ms', health: 99.5, icon: Zap, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'WhatsApp Service', desc: 'Meta Cloud API Messaging Bridge', status: 'ONLINE', latency: '180 ms', health: 98.8, icon: Bell, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'PDF Generation Service', desc: 'High-Speed Document Compiler Worker', status: 'ONLINE', latency: '75 ms', health: 99.7, icon: FileText, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'File Storage Status', desc: 'Cloud Object Storage & Media Bucket', status: 'ONLINE', latency: '22 ms', health: 100, icon: HardDrive, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'Authentication Service', desc: 'JWT Token Security & Session Guard', status: 'ONLINE', latency: '6 ms', health: 100, icon: Lock, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'Backup Service', desc: 'Automated Real-Time Cloud Snapshot', status: 'ONLINE', latency: '5 ms', health: 100, icon: ShieldCheck, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'Analytics Service', desc: 'Telemetry & Audit Logs Aggregator', status: 'ONLINE', latency: '12 ms', health: 99.9, icon: BarChart3, color: 'text-emerald-500', bg: 'bg-emerald-500/10' }
  ];

  // Incidents Data
  const incidents = [
    { id: 'INC-2026-091', type: 'Wrong Room Case', room: 'Room 204', desc: 'Student B2022-042 entered wrong hall, redirected to Room 302', priority: 'Low', status: 'Resolved', time: '14 mins ago' },
    { id: 'INC-2026-088', type: 'Late Arrival', room: 'Room 401', desc: '12 students delayed due to transit traffic, allowed with extension', priority: 'Medium', status: 'Resolved', time: '32 mins ago' },
    { id: 'INC-2026-082', type: 'Cheating Report', room: 'Room 502', desc: 'Unauthorized notes detected during CS-301 examination', priority: 'High', status: 'Pending', time: '45 mins ago' },
    { id: 'INC-2026-079', type: 'Medical Emergency', room: 'Room 303', desc: 'Student reported dizziness, medical officer attended immediately', priority: 'High', status: 'Resolved', time: '1 hour ago' },
    { id: 'INC-2026-071', type: 'Technical Issue', room: 'Room 201', desc: 'Invigilator tablet scanner re-synced with primary node', priority: 'Low', status: 'Resolved', time: '2 hours ago' }
  ];

  // Backup history
  const backups = [
    { id: 'BK-9942', type: 'Automated Snapshot', size: '12.4 GB', encryption: 'AES-256-GCM', status: 'SUCCESS', timestamp: 'Today at 04:00 AM', verified: true },
    { id: 'BK-9941', type: 'Pre-Exam Delta', size: '12.1 GB', encryption: 'AES-256-GCM', status: 'SUCCESS', timestamp: 'Yesterday at 08:00 PM', verified: true },
    { id: 'BK-9940', type: 'Automated Snapshot', size: '12.0 GB', encryption: 'AES-256-GCM', status: 'SUCCESS', timestamp: 'Yesterday at 04:00 AM', verified: true },
    { id: 'BK-9939', type: 'Weekly Full Archive', size: '48.2 GB', encryption: 'AES-256-GCM', status: 'SUCCESS', timestamp: '22 Jul 2026, 02:00 AM', verified: true }
  ];

  // Audit trail summary
  const auditLogs = [
    { user: 'Registrar Office (Admin)', action: 'Generated Master Seating Allocation for Morning Shift', target: 'Academic Block Floors 2-6', time: '8 mins ago', status: 'SUCCESS' },
    { user: 'Dr. Muhammad Asif (Invigilator)', action: 'Verified 42 Student Admit Cards via QR Scan', target: 'Room 302', time: '15 mins ago', status: 'SUCCESS' },
    { user: 'System Worker (Cron)', action: 'Executed Real-Time Backup Snapshot BK-9942', target: 'Cloud Storage Vault', time: '4 hours ago', status: 'SUCCESS' },
    { user: 'Security Guard Node', action: 'Failed Login Attempt Blocked (IP: 192.168.1.104)', target: 'Auth Gateway', time: '5 hours ago', status: 'BLOCKED' },
    { user: 'Prof. Sarah Khan (Teacher)', action: 'Checked-in for Morning Duty Session', target: 'Academic Block Floor 3', time: '6 hours ago', status: 'SUCCESS' }
  ];

  return (
    <div className={`space-y-6 animate-fade-in text-gray-900 dark:text-gray-100 ${isModal ? 'p-1' : ''}`}>
      
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-8 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-emerald-500/40 flex items-center gap-3 text-xs font-bold"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                SYSTEM STATUS: ALL OPERATIONAL
              </span>
              <span className="text-gray-400 text-xs font-medium">SLA Uptime: <strong className="text-white">99.99%</strong></span>
              <span className="text-gray-400 text-xs font-medium">Last Checked: <strong className="text-emerald-300">{lastUpdatedTime}</strong></span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-3">
              <Activity className="w-8 h-8 text-orange-500 animate-pulse" />
              Enterprise System Health Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-3xl">
              Real-time university infrastructure telemetry, active exam monitoring, service diagnostics, and security audit logs.
            </p>
          </div>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* Auto Refresh Toggle */}
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-1.5 flex items-center gap-2 text-xs">
              <span className="text-gray-400 font-bold px-2 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-orange-400" /> Auto-Refresh:
              </span>
              <select
                value={refreshInterval}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setRefreshInterval(val);
                  setSecondsToNextRefresh(val || 30);
                }}
                className="bg-slate-900 text-white font-bold px-2 py-1 rounded-xl border border-slate-700 text-xs cursor-pointer focus:outline-none"
              >
                <option value={15}>15s</option>
                <option value={30}>30s</option>
                <option value={60}>60s</option>
                <option value={0}>Off</option>
              </select>

              {refreshInterval > 0 && (
                <span className="text-[10px] font-mono font-black text-emerald-400 bg-emerald-950/80 px-2 py-1 rounded-lg border border-emerald-800/60">
                  {secondsToNextRefresh}s
                </span>
              )}

              <button
                onClick={triggerManualRefresh}
                disabled={isRefreshing}
                className="p-1.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl transition-all cursor-pointer font-bold flex items-center gap-1 text-xs shadow-md"
                title="Refresh Telemetry Now"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>

            {/* Export Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadPDF}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
                title="Download PDF Report"
              >
                <FileText className="w-3.5 h-3.5 text-rose-400" />
                <span>PDF</span>
              </button>
              
              <button
                onClick={handleExportExcel}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
                title="Export Excel"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                <span>Excel</span>
              </button>

              <button
                onClick={handleExportCSV}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
                title="Export CSV Data"
              >
                <Download className="w-3.5 h-3.5 text-amber-400" />
                <span>CSV</span>
              </button>

              <button
                onClick={handlePrint}
                className="px-3 py-2 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-orange-600/20"
                title="Print Dashboard"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            </div>

            {isModal && onCloseModal && (
              <button
                onClick={onCloseModal}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-gray-300 hover:text-white rounded-xl transition-colors cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            )}

          </div>

        </div>

      </div>

      {/* Global Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-gray-200 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Student, Teacher, Room, Course..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-slate-800/80 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto text-xs">
            <span className="font-bold text-gray-500 flex items-center gap-1 text-[11px]">
              <Filter className="w-3.5 h-3.5 text-orange-500" /> Filters:
            </span>

            <select
              value={selectedFloor}
              onChange={(e) => setSelectedFloor(e.target.value)}
              className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-bold cursor-pointer"
            >
              <option value="All">All Floors</option>
              <option value="Floor 2">2nd Floor</option>
              <option value="Floor 3">3rd Floor</option>
              <option value="Floor 4">4th Floor</option>
              <option value="Floor 5">5th Floor</option>
              <option value="Floor 6">6th Floor</option>
            </select>

            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-bold cursor-pointer"
            >
              <option value="All">All Departments</option>
              <option value="CS">Computer Science</option>
              <option value="SE">Software Engineering</option>
              <option value="EE">Electrical Engineering</option>
              <option value="ME">Mechanical Engineering</option>
            </select>

            <select
              value={selectedSession}
              onChange={(e) => setSelectedSession(e.target.value)}
              className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-bold cursor-pointer"
            >
              <option value="All">All Exam Sessions</option>
              <option value="Morning">Morning Shift (09:00 AM)</option>
              <option value="Evening">Evening Shift (02:00 PM)</option>
            </select>

            <select
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-bold cursor-pointer"
            >
              <option value="Today">Today (25 Jul 2026)</option>
              <option value="Yesterday">Yesterday</option>
              <option value="Last 7 Days">Last 7 Days</option>
            </select>

            {(searchQuery || selectedFloor !== 'All' || selectedDept !== 'All' || selectedSession !== 'All') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedFloor('All');
                  setSelectedDept('All');
                  setSelectedSession('All');
                }}
                className="text-[11px] font-bold text-orange-600 hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>

        </div>
      </div>

      {/* SYSTEM STATUS - 10 Core Services Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-orange-600" />
            Microservices & Core Infrastructure Status
          </h2>
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-xl border border-emerald-200 dark:border-emerald-800">
            10 / 10 Services Healthy
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {servicesData.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xs hover:border-orange-300 dark:hover:border-orange-800 transition-all space-y-2.5 group"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-8 h-8 rounded-xl ${srv.bg} flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${srv.color}`} />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {srv.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-xs text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors">
                    {srv.name}
                  </h3>
                  <p className="text-[10px] text-gray-500 line-clamp-1">{srv.desc}</p>
                </div>

                <div className="pt-1 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-gray-500">Response:</span>
                  <span className="font-bold text-gray-900 dark:text-white">{srv.latency}</span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-gray-500">
                    <span>Health</span>
                    <span className="text-emerald-600 dark:text-emerald-400">{srv.health}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${srv.health}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* LIVE EXAM MONITOR SECTION */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 font-extrabold text-[10px] rounded-full uppercase flex items-center gap-1">
                <Radio className="w-3 h-3 animate-ping text-rose-500" /> LIVE EXAM SESSION
              </span>
              <span className="text-xs text-gray-500 font-bold">Morning Shift: 09:00 AM - 12:00 PM</span>
            </div>
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white mt-1">Live Exam Monitor & Shift Telemetry</h2>
          </div>

          {/* Countdown Clock */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-600 text-white px-4 py-2.5 rounded-2xl flex items-center gap-3 shadow-md">
            <Clock className="w-5 h-5 text-amber-200 animate-spin" />
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider block text-amber-100">Session Time Remaining</span>
              <span className="text-base font-black font-mono tracking-wider">{sessionTimeLeft}</span>
            </div>
          </div>
        </div>

        {/* Live Exam Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="p-3.5 bg-orange-50/60 dark:bg-orange-950/20 rounded-2xl border border-orange-200/60 dark:border-orange-900/40">
            <span className="text-[10px] font-extrabold text-orange-600 dark:text-orange-400 uppercase tracking-wider block">Today's Total</span>
            <span className="text-2xl font-black text-gray-900 dark:text-white mt-1 block">14 Exams</span>
            <span className="text-[10px] text-gray-500 font-semibold">Across 4 Blocks</span>
          </div>

          <div className="p-3.5 bg-emerald-50/60 dark:bg-emerald-950/20 rounded-2xl border border-emerald-200/60 dark:border-emerald-900/40">
            <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">Running Now</span>
            <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1 block">8 Active</span>
            <span className="text-[10px] text-gray-500 font-semibold">Morning Session</span>
          </div>

          <div className="p-3.5 bg-blue-50/60 dark:bg-blue-950/20 rounded-2xl border border-blue-200/60 dark:border-blue-900/40">
            <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">Upcoming</span>
            <span className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1 block">6 Pending</span>
            <span className="text-[10px] text-gray-500 font-semibold">Evening Session</span>
          </div>

          <div className="p-3.5 bg-purple-50/60 dark:bg-purple-950/20 rounded-2xl border border-purple-200/60 dark:border-purple-900/40">
            <span className="text-[10px] font-extrabold text-purple-600 dark:text-purple-400 uppercase tracking-wider block">Completed</span>
            <span className="text-2xl font-black text-purple-600 dark:text-purple-400 mt-1 block">4 Finished</span>
            <span className="text-[10px] text-gray-500 font-semibold">Early Session</span>
          </div>

          <div className="p-3.5 bg-rose-50/60 dark:bg-rose-950/20 rounded-2xl border border-rose-200/60 dark:border-rose-900/40">
            <span className="text-[10px] font-extrabold text-rose-600 dark:text-rose-400 uppercase tracking-wider block">Cancelled</span>
            <span className="text-2xl font-black text-gray-900 dark:text-white mt-1 block">0 Cases</span>
            <span className="text-[10px] text-gray-500 font-semibold">Zero Disruptions</span>
          </div>

          <div className="p-3.5 bg-amber-50/60 dark:bg-amber-950/20 rounded-2xl border border-amber-200/60 dark:border-amber-900/40">
            <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">Delayed</span>
            <span className="text-2xl font-black text-gray-900 dark:text-white mt-1 block">0 Delays</span>
            <span className="text-[10px] text-gray-500 font-semibold">100% On Time</span>
          </div>
        </div>

        {/* Active Exam Halls Grid */}
        <div className="space-y-3">
          <h3 className="font-extrabold text-xs uppercase tracking-wider text-gray-500">Active Examination Halls in Academic Block</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { room: 'Room 201', floor: 'Floor 2', course: 'CS-301 Algorithms', students: '40 / 40', invigilator: 'Dr. M. Asif', status: 'IN PROGRESS', progress: 65 },
              { room: 'Room 302', floor: 'Floor 3', course: 'SE-402 Software Eng', students: '38 / 40', invigilator: 'Prof. S. Khan', status: 'IN PROGRESS', progress: 70 },
              { room: 'Room 401', floor: 'Floor 4', course: 'EE-201 Circuits II', students: '35 / 35', invigilator: 'Dr. Tariq Mahmood', status: 'IN PROGRESS', progress: 50 },
              { room: 'Room 502', floor: 'Floor 5', course: 'ME-101 Dynamics', students: '32 / 35', invigilator: 'Engr. A. Raza', status: 'IN PROGRESS', progress: 60 }
            ].map((hall, hIdx) => (
              <div key={hIdx} className="p-4 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700/80 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-black text-sm text-gray-900 dark:text-white">{hall.room}</span>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-[10px] rounded-md">
                    {hall.status}
                  </span>
                </div>
                <p className="text-xs font-bold text-orange-600 dark:text-orange-400">{hall.course}</p>
                <div className="text-[11px] text-gray-500 space-y-0.5 font-medium">
                  <p>Students Present: <strong className="text-gray-900 dark:text-white">{hall.students}</strong></p>
                  <p>Invigilator: <strong className="text-gray-900 dark:text-white">{hall.invigilator}</strong></p>
                </div>
                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-[10px] text-gray-500 font-bold">
                    <span>Duration Progress</span>
                    <span>{hall.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 rounded-full" style={{ width: `${hall.progress}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* TWO COLUMN TELEMETRY: UNIVERSITY OVERVIEW + SEAT ALLOCATION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* UNIVERSITY OVERVIEW & FLOOR DIRECTORY */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
            <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <Building className="w-5 h-5 text-orange-600" />
              University Overview & Academic Block Usage
            </h2>
            <span className="text-xs font-bold text-gray-500">6 Floors Active</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700/80">
              <span className="text-[10px] font-extrabold text-gray-500 uppercase">Total Enrolled</span>
              <span className="text-xl font-black text-gray-900 dark:text-white block mt-0.5">15,420</span>
              <span className="text-[10px] text-emerald-600 font-bold">Students</span>
            </div>

            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200/60 dark:border-emerald-800/60">
              <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase">Present Today</span>
              <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 block mt-0.5">12,850</span>
              <span className="text-[10px] text-emerald-700 font-bold">83.3% Attendance</span>
            </div>

            <div className="p-3 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-200/60 dark:border-rose-800/60">
              <span className="text-[10px] font-extrabold text-rose-600 dark:text-rose-400 uppercase">Absent Today</span>
              <span className="text-xl font-black text-rose-600 dark:text-rose-400 block mt-0.5">342</span>
              <span className="text-[10px] text-rose-700 font-bold">2.2% Leave/Medical</span>
            </div>

            <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-2xl border border-amber-200/60 dark:border-amber-800/60">
              <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase">Late Arrivals</span>
              <span className="text-xl font-black text-amber-600 dark:text-amber-400 block mt-0.5">88</span>
              <span className="text-[10px] text-amber-700 font-bold">Permitted via QR</span>
            </div>
          </div>

          {/* Academic Block Floor Directory Gauges */}
          <div className="space-y-3 pt-2">
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-gray-500">Academic Block Floor Usage Directory</h3>
            
            <div className="space-y-2.5 text-xs">
              {[
                { floor: 'Second Floor (Rooms 201 - 214)', occupancy: '12 / 14 Halls', pct: 85.7, color: 'bg-emerald-500' },
                { floor: 'Third Floor (Rooms 301 - 314)', occupancy: '14 / 14 Halls', pct: 100, color: 'bg-orange-500' },
                { floor: 'Fourth Floor (Rooms 401 - 412)', occupancy: '10 / 12 Halls', pct: 83.3, color: 'bg-emerald-500' },
                { floor: 'Fifth Floor (Rooms 501 - 510)', occupancy: '4 / 10 Halls', pct: 40.0, color: 'bg-blue-500' },
                { floor: 'Sixth Floor (Rooms 601 - 610)', occupancy: '2 / 10 Halls', pct: 20.0, color: 'bg-purple-500' }
              ].map((flr, fIdx) => (
                <div key={fIdx} className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-700/60 space-y-1.5">
                  <div className="flex justify-between items-center font-bold">
                    <span className="text-gray-900 dark:text-white">{flr.floor}</span>
                    <span className="text-gray-500">{flr.occupancy} ({flr.pct}%)</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className={`h-full ${flr.color} rounded-full`} style={{ width: `${flr.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* SEAT ALLOCATION TELEMETRY */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
            <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-orange-600" />
              Seat Allocation & Capacity Telemetry
            </h2>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-xl">
              0 Conflicts Detected
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 bg-orange-50/80 dark:bg-orange-950/30 rounded-2xl border border-orange-200/60 dark:border-orange-800/60">
              <span className="text-[10px] font-extrabold text-orange-600 dark:text-orange-400 uppercase block">Allocated Seats</span>
              <span className="text-2xl font-black text-gray-900 dark:text-white mt-1 block">8,500</span>
              <span className="text-[10px] text-gray-500 font-semibold">Active Exam Hall</span>
            </div>

            <div className="p-3.5 bg-emerald-50/80 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200/60 dark:border-emerald-800/60">
              <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase block">Available Seats</span>
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1 block">6,920</span>
              <span className="text-[10px] text-gray-500 font-semibold">Ready for Evening</span>
            </div>

            <div className="p-3.5 bg-blue-50/80 dark:bg-blue-950/30 rounded-2xl border border-blue-200/60 dark:border-blue-800/60 col-span-2 sm:col-span-1">
              <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase block">Room Capacity</span>
              <span className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1 block">15,420</span>
              <span className="text-[10px] text-gray-500 font-semibold">Max Campus Limit</span>
            </div>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700/80 space-y-3">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-gray-700 dark:text-gray-300">Global Seat Utilization Ratio</span>
              <span className="text-orange-600 dark:text-orange-400 font-mono text-sm font-black">55.1%</span>
            </div>
            <div className="w-full h-3 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden flex">
              <div className="bg-orange-500 h-full" style={{ width: '55.1%' }} title="Allocated Seats" />
              <div className="bg-emerald-500 h-full" style={{ width: '44.9%' }} title="Available Seats" />
            </div>
            <div className="flex justify-between text-[11px] text-gray-500 font-medium">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block" /> 8,500 Seats Allocated</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> 6,920 Seats Available</span>
            </div>
          </div>

          {/* Conflict & Unallocated Status */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <div>
                <span className="font-extrabold text-emerald-800 dark:text-emerald-300 block">0 Seat Conflicts</span>
                <span className="text-[10px] text-emerald-600">All student IDs unique</span>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <div>
                <span className="font-extrabold text-emerald-800 dark:text-emerald-300 block">0 Unallocated</span>
                <span className="text-[10px] text-emerald-600">100% students seated</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* THREE COLUMN TELEMETRY: QR ANALYTICS + INCIDENTS + NOTIFICATION CENTER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* QR CODE ANALYTICS */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <QrCode className="w-4 h-4 text-orange-600" />
              QR Code Verification Telemetry
            </h2>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-lg">
              99.28% Pass
            </span>
          </div>

          <div className="text-center py-2 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700/60">
            <span className="text-[10px] font-extrabold uppercase text-gray-500 block">Total Scans Today</span>
            <span className="text-3xl font-black text-gray-900 dark:text-white font-mono mt-0.5 block">12,480</span>
            <span className="text-[10px] text-emerald-600 font-bold">12,390 Verifications Passed</span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40">
              <span className="font-bold text-emerald-800 dark:text-emerald-300">Successful Verifications</span>
              <span className="font-mono font-bold text-emerald-600">12,390 (99.28%)</span>
            </div>

            <div className="flex justify-between items-center p-2 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/40">
              <span className="font-bold text-rose-800 dark:text-rose-300">Failed Verifications</span>
              <span className="font-mono font-bold text-rose-600">42 (0.34%)</span>
            </div>

            <div className="flex justify-between items-center p-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40">
              <span className="font-bold text-amber-800 dark:text-amber-300">Duplicate Attempts</span>
              <span className="font-mono font-bold text-amber-600">18 (0.14%)</span>
            </div>

            <div className="flex justify-between items-center p-2 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700">
              <span className="font-bold text-gray-700 dark:text-gray-300">Invalid QR Codes</span>
              <span className="font-mono font-bold text-gray-600 dark:text-gray-400">30 (0.24%)</span>
            </div>
          </div>
        </div>

        {/* INCIDENT MONITOR */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-orange-600" />
              Real-Time Incident Monitor
            </h2>
            <span className="text-[10px] font-bold text-orange-600 bg-orange-50 dark:bg-orange-950 px-2 py-0.5 rounded-lg">
              5 Total Cases
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 bg-rose-50 dark:bg-rose-950/30 rounded-xl border border-rose-200 dark:border-rose-800/40">
              <span className="text-[9px] font-bold text-rose-600 uppercase block">Pending</span>
              <span className="text-lg font-black text-rose-600">1 Case</span>
            </div>
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/40">
              <span className="text-[9px] font-bold text-emerald-600 uppercase block">Resolved</span>
              <span className="text-lg font-black text-emerald-600">4 Cases</span>
            </div>
            <div className="p-2 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800/40">
              <span className="text-[9px] font-bold text-amber-600 uppercase block">High Alert</span>
              <span className="text-lg font-black text-amber-600">0 Active</span>
            </div>
          </div>

          <div className="space-y-2 max-h-52 overflow-y-auto pr-1 text-xs">
            {incidents.map((inc) => (
              <div key={inc.id} className="p-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-700/60 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900 dark:text-white text-[11px]">{inc.type} - {inc.room}</span>
                  <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${inc.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'}`}>
                    {inc.status}
                  </span>
                </div>
                <p className="text-[10px] text-gray-500 leading-tight">{inc.desc}</p>
                <span className="text-[9px] text-gray-400 block">{inc.time} • {inc.id}</span>
              </div>
            ))}
          </div>
        </div>

        {/* NOTIFICATION CENTER TELEMETRY */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <Bell className="w-4 h-4 text-orange-600" />
              Notification Center Gateway
            </h2>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-lg">
              27,050 Dispatched
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-700">
              <span className="text-[10px] font-extrabold text-gray-500 uppercase block">Emails Sent</span>
              <span className="text-lg font-black text-gray-900 dark:text-white mt-0.5 block">14,250</span>
              <span className="text-[9px] text-emerald-600 font-bold">12 Pending Queue</span>
            </div>

            <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-700">
              <span className="text-[10px] font-extrabold text-gray-500 uppercase block">WhatsApp Sent</span>
              <span className="text-lg font-black text-gray-900 dark:text-white mt-0.5 block">12,800</span>
              <span className="text-[9px] text-emerald-600 font-bold">8 Retrying</span>
            </div>
          </div>

          <div className="p-3 bg-orange-50/60 dark:bg-orange-950/20 rounded-2xl border border-orange-200/60 dark:border-orange-900/40 space-y-1.5 text-xs">
            <span className="font-extrabold text-orange-800 dark:text-orange-300 block text-[11px]">Recent Campus Broadcast</span>
            <p className="text-[10px] text-gray-600 dark:text-gray-300 leading-tight">
              "Morning session seat allocations and QR verification guidelines dispatched to all 12,850 present students."
            </p>
          </div>
        </div>

      </div>

      {/* SYSTEM PERFORMANCE & HARDWARE RESOURCE METRICS */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
          <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-orange-600" />
            System Performance & Hardware Resource Telemetry
          </h2>
          <span className="text-xs font-mono font-bold text-gray-500">Node Cluster: NUTECH-PRIMARY-01</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 text-xs">
          <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700">
            <span className="text-[10px] text-gray-500 font-bold uppercase block">API Response</span>
            <span className="text-base font-black font-mono text-gray-900 dark:text-white mt-1 block">14.0 ms</span>
            <span className="text-[9px] text-emerald-600 font-bold">Ultra Fast</span>
          </div>

          <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700">
            <span className="text-[10px] text-gray-500 font-bold uppercase block">Page Load Time</span>
            <span className="text-base font-black font-mono text-gray-900 dark:text-white mt-1 block">0.38 s</span>
            <span className="text-[9px] text-emerald-600 font-bold">Optimal</span>
          </div>

          <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700">
            <span className="text-[10px] text-gray-500 font-bold uppercase block">DB Query Speed</span>
            <span className="text-base font-black font-mono text-gray-900 dark:text-white mt-1 block">3.2 ms</span>
            <span className="text-[9px] text-emerald-600 font-bold">Indexed</span>
          </div>

          <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700">
            <span className="text-[10px] text-gray-500 font-bold uppercase block">RAM Memory</span>
            <span className="text-base font-black font-mono text-gray-900 dark:text-white mt-1 block">3.8 / 16 GB</span>
            <span className="text-[9px] text-blue-600 font-bold">23.7% Used</span>
          </div>

          <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700">
            <span className="text-[10px] text-gray-500 font-bold uppercase block">CPU Load</span>
            <span className="text-base font-black font-mono text-gray-900 dark:text-white mt-1 block">14.2%</span>
            <span className="text-[9px] text-emerald-600 font-bold">Low Load</span>
          </div>

          <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700">
            <span className="text-[10px] text-gray-500 font-bold uppercase block">Storage Usage</span>
            <span className="text-base font-black font-mono text-gray-900 dark:text-white mt-1 block">42.1 / 250 GB</span>
            <span className="text-[9px] text-purple-600 font-bold">16.8% Used</span>
          </div>

          <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700">
            <span className="text-[10px] text-gray-500 font-bold uppercase block">Bandwidth</span>
            <span className="text-base font-black font-mono text-gray-900 dark:text-white mt-1 block">1.2 GB/s</span>
            <span className="text-[9px] text-emerald-600 font-bold">High Capacity</span>
          </div>

          <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700">
            <span className="text-[10px] text-gray-500 font-bold uppercase block">App Uptime</span>
            <span className="text-base font-black font-mono text-gray-900 dark:text-white mt-1 block">99.99%</span>
            <span className="text-[9px] text-emerald-600 font-bold">142 Days</span>
          </div>
        </div>
      </div>

      {/* TWO COLUMN: BACKUP MONITOR + AUDIT LOG SUMMARY */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* BACKUP MONITOR */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
            <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-orange-600" />
              Automated Cloud Backup & Disaster Recovery
            </h2>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-xl">
              100% Synchronized
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700">
              <span className="text-[10px] text-gray-500 font-bold uppercase block">Last Successful Backup</span>
              <span className="text-sm font-black text-gray-900 dark:text-white mt-1 block">Today at 04:00 AM</span>
              <span className="text-[10px] text-emerald-600 font-bold">Size: 12.4 GB (Encrypted)</span>
            </div>

            <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700">
              <span className="text-[10px] text-gray-500 font-bold uppercase block">Next Scheduled Backup</span>
              <span className="text-sm font-black text-gray-900 dark:text-white mt-1 block">In 18 hours (04:00 AM)</span>
              <span className="text-[10px] text-blue-600 font-bold">Restore Status: Verified</span>
            </div>
          </div>

          {/* Backup History Table */}
          <div className="space-y-2 text-xs">
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-gray-500">Recent Cloud Snapshot History</h3>
            <div className="space-y-1.5">
              {backups.map((bk) => (
                <div key={bk.id} className="p-2.5 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <div>
                      <span className="font-bold text-gray-900 dark:text-white block text-[11px]">{bk.id} • {bk.type}</span>
                      <span className="text-[10px] text-gray-500">{bk.timestamp} • {bk.size} ({bk.encryption})</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-extrabold text-[9px] rounded">
                    VERIFIED
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* AUDIT LOG SUMMARY */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
            <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
              <History className="w-5 h-5 text-orange-600" />
              Security Audit Log Summary
            </h2>
            <span className="text-xs font-bold text-gray-500">184 Active Sessions</span>
          </div>

          <div className="space-y-2 text-xs max-h-72 overflow-y-auto pr-1">
            {auditLogs.map((log, lIdx) => (
              <div key={lIdx} className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700/80 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900 dark:text-white text-[11px]">{log.user}</span>
                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded ${log.status === 'SUCCESS' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'}`}>
                    {log.status}
                  </span>
                </div>
                <p className="text-[10px] text-gray-600 dark:text-gray-300 leading-tight">{log.action}</p>
                <div className="flex justify-between text-[9px] text-gray-400 pt-0.5">
                  <span>Target: {log.target}</span>
                  <span>{log.time}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}
