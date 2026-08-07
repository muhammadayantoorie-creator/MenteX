import React, { useState, useMemo } from 'react';
import { 
  MessageSquareHeart, Star, ShieldCheck, Bug, CheckCircle2, AlertTriangle, 
  Send, Download, Search, Filter, RefreshCw, Sparkles, UserCheck, GraduationCap, 
  Users, BarChart3, PieChart, TrendingUp, HelpCircle, Upload, X, Eye, Edit3, 
  FileSpreadsheet, FileText, Check, Clock, ShieldAlert, Award, ArrowUpRight, 
  Smile, Frown, Meh, ThumbsUp, Layers, ChevronRight, Info, Building
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FeedbackRecord, 
  CategoryRatings, 
  WrittenFeedback, 
  BugReportDetail, 
  FeedbackStatus, 
  BugCategory, 
  BugSeverity 
} from '../types';
import { INITIAL_FEEDBACK_RECORDS } from '../data/feedbackData';

interface FeedbackImprovementCenterProps {
  currentUserRole: 'Admin' | 'Student' | 'Teacher';
  currentUserEmail: string;
  currentUserName?: string;
}

// 15 Category Metadata Labels
const CATEGORIES_CONFIG: { key: keyof CategoryRatings; label: string; desc: string; iconName: string }[] = [
  { key: 'overallExperience', label: 'Overall Experience', desc: 'General satisfaction with MenteX platform', iconName: 'Star' },
  { key: 'dashboardDesign', label: 'Dashboard Design', desc: 'Visual clarity & executive metrics overview', iconName: 'BarChart3' },
  { key: 'userInterface', label: 'User Interface', desc: 'Aesthetics, typography, and color harmony', iconName: 'Layers' },
  { key: 'easeOfNavigation', label: 'Ease of Navigation', desc: 'Menu structure and page transitions', iconName: 'ChevronRight' },
  { key: 'seatAllocationExperience', label: 'Seat Allocation Experience', desc: 'Automated 60-seat matrix & room assignments', iconName: 'Award' },
  { key: 'timetableModule', label: 'Timetable Module', desc: 'Exam schedules and shift management', iconName: 'Clock' },
  { key: 'qrVerification', label: 'QR Verification', desc: 'Mobile ticket scanner & hall entry speed', iconName: 'ShieldCheck' },
  { key: 'notifications', label: 'Notifications', desc: 'SMS, WhatsApp, and system alert updates', iconName: 'Info' },
  { key: 'performanceAndSpeed', label: 'Performance & Speed', desc: 'Page load times and algorithmic computation', iconName: 'TrendingUp' },
  { key: 'mobileDesktopExperience', label: 'Mobile/Desktop Experience', desc: 'Cross-device responsiveness and touch usability', iconName: 'Smile' },
  { key: 'accessibility', label: 'Accessibility', desc: 'Readability, contrast, and keyboard navigation', iconName: 'Eye' },
  { key: 'reliability', label: 'Reliability', desc: 'System uptime and zero data loss guarantee', iconName: 'CheckCircle2' },
  { key: 'aiCopilot', label: 'AI Copilot', desc: 'Exam flow assistant and conflict detection', iconName: 'Sparkles' },
  { key: 'reports', label: 'Reports', desc: 'Exporting PDF rosters & attendance sheets', iconName: 'FileText' },
  { key: 'securityAndTrust', label: 'Security & Trust', desc: 'Role permissions and data privacy standards', iconName: 'ShieldAlert' },
];

export default function FeedbackImprovementCenter({
  currentUserRole,
  currentUserEmail,
  currentUserName = currentUserRole === 'Student' ? 'Student Candidate' : currentUserRole === 'Teacher' ? 'Faculty Member' : 'System Administrator'
}: FeedbackImprovementCenterProps) {

  // Master Feedback Records
  const [feedbackList, setFeedbackList] = useState<FeedbackRecord[]>(INITIAL_FEEDBACK_RECORDS);

  // Module Active View Tab
  const [activeTab, setActiveTab] = useState<'submit' | 'directory' | 'analytics' | 'bugs'>(
    currentUserRole === 'Admin' ? 'analytics' : 'submit'
  );

  // Role Selection for Feedback Submission
  const [submitUserRole, setSubmitUserRole] = useState<'Student' | 'Teacher'>(
    currentUserRole === 'Teacher' ? 'Teacher' : 'Student'
  );

  const [submitUserName, setSubmitUserName] = useState<string>(currentUserName);
  const [submitUserEmail, setSubmitUserEmail] = useState<string>(currentUserEmail);
  const [submitDepartment, setSubmitDepartment] = useState<string>('Computer Science');
  const [submitFaculty, setSubmitFaculty] = useState<string>('Information Technology');

  // 15 Star Ratings State
  const [ratings, setRatings] = useState<CategoryRatings>({
    overallExperience: 5,
    dashboardDesign: 5,
    userInterface: 5,
    easeOfNavigation: 5,
    seatAllocationExperience: 5,
    timetableModule: 5,
    qrVerification: 5,
    notifications: 5,
    performanceAndSpeed: 5,
    mobileDesktopExperience: 5,
    accessibility: 5,
    reliability: 5,
    aiCopilot: 5,
    reports: 5,
    securityAndTrust: 5,
  });

  // Written Text Answers
  const [written, setWritten] = useState<WrittenFeedback>({
    likedMost: '',
    problemsFaced: '',
    featureNeedsImprovement: '',
    newFeatureRequested: '',
    additionalComments: ''
  });

  // Bug Report Form State
  const [isBugReport, setIsBugReport] = useState<boolean>(false);
  const [bugCategory, setBugCategory] = useState<BugCategory>('UI Issue');
  const [bugSeverity, setBugSeverity] = useState<BugSeverity>('Medium');
  const [bugDescription, setBugDescription] = useState<string>('');
  const [stepsToReproduce, setStepsToReproduce] = useState<string>('');
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);

  // Form Submission Processing & Anti-Duplicate
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showThankYouModal, setShowThankYouModal] = useState<boolean>(false);
  const [latestSubmittedTicketId, setLatestSubmittedTicketId] = useState<string>('');
  const [formValidationMessage, setFormValidationMessage] = useState<string | null>(null);

  // Admin Filters State
  const [roleFilter, setRoleFilter] = useState<'All' | 'Student' | 'Teacher'>('All');
  const [dateFilter, setDateFilter] = useState<'All Time' | 'Today' | 'This Week' | 'This Month'>('All Time');
  const [ratingFilter, setRatingFilter] = useState<'All' | '5' | '4' | '3' | '2' | '1'>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | FeedbackStatus>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected Record Drawer / Detail View
  const [selectedRecord, setSelectedRecord] = useState<FeedbackRecord | null>(null);

  // Calculate live average of current submission form
  const currentFormAverage = useMemo(() => {
    const values = Object.values(ratings) as number[];
    const sum = values.reduce((a: number, b: number) => a + b, 0);
    return Math.round((sum / values.length) * 10) / 10;
  }, [ratings]);

  // Handle Screenshot Upload Preview
  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setScreenshotFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Form Submit Handler
  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    setFormValidationMessage(null);

    // Form Validation Checks
    if (!submitUserName.trim() || !submitUserEmail.trim()) {
      setFormValidationMessage('Please provide your complete name and institutional email address.');
      return;
    }

    if (!written.likedMost.trim() && !written.additionalComments.trim() && !isBugReport) {
      setFormValidationMessage('Please enter at least one comment or answer regarding what you liked or experienced.');
      return;
    }

    if (isBugReport && !bugDescription.trim()) {
      setFormValidationMessage('Please describe the bug or issue you encountered.');
      return;
    }

    setIsSubmitting(true);

    // Simulate Network Request with delay & ticket generation
    setTimeout(() => {
      const newTicketId = `FB-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      const newRecord: FeedbackRecord = {
        id: newTicketId,
        userRole: submitUserRole,
        userEmail: submitUserEmail,
        userName: submitUserName,
        department: submitDepartment,
        faculty: submitFaculty,
        submittedAt: new Date().toISOString(),
        ratings: { ...ratings },
        averageRating: currentFormAverage,
        written: { ...written },
        bugReport: {
          isBugReport,
          bugCategory: isBugReport ? bugCategory : undefined,
          bugSeverity: isBugReport ? bugSeverity : undefined,
          bugDescription: isBugReport ? bugDescription : undefined,
          stepsToReproduce: isBugReport ? stepsToReproduce : undefined,
          screenshotUrl: screenshotPreview || undefined,
          screenshotName: screenshotFile ? screenshotFile.name : undefined
        },
        status: 'New',
        adminNotes: '',
        updatedAt: new Date().toISOString()
      };

      setFeedbackList(prev => [newRecord, ...prev]);
      setLatestSubmittedTicketId(newTicketId);
      setIsSubmitting(false);
      setShowThankYouModal(true);

      // Reset Written Answers & Bug Form
      setWritten({
        likedMost: '',
        problemsFaced: '',
        featureNeedsImprovement: '',
        newFeatureRequested: '',
        additionalComments: ''
      });
      setIsBugReport(false);
      setBugDescription('');
      setStepsToReproduce('');
      setScreenshotFile(null);
      setScreenshotPreview(null);
    }, 800);
  };

  // Update Status of a Feedback Record
  const handleUpdateStatus = (recordId: string, newStatus: FeedbackStatus, notes?: string) => {
    setFeedbackList(prev => prev.map(item => {
      if (item.id === recordId) {
        return {
          ...item,
          status: newStatus,
          adminNotes: notes !== undefined ? notes : item.adminNotes,
          updatedAt: new Date().toISOString()
        };
      }
      return item;
    }));

    if (selectedRecord && selectedRecord.id === recordId) {
      setSelectedRecord(prev => prev ? {
        ...prev,
        status: newStatus,
        adminNotes: notes !== undefined ? notes : prev.adminNotes,
        updatedAt: new Date().toISOString()
      } : null);
    }
  };

  // Filtered Feedback Records List
  const filteredRecords = useMemo(() => {
    return feedbackList.filter(item => {
      // Role Filter
      if (roleFilter !== 'All' && item.userRole !== roleFilter) return false;

      // Rating Filter
      if (ratingFilter !== 'All') {
        const rTarget = Number(ratingFilter);
        if (Math.round(item.averageRating) !== rTarget) return false;
      }

      // Status Filter
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;

      // Date Filter
      if (dateFilter !== 'All Time') {
        const itemDate = new Date(item.submittedAt);
        const now = new Date();
        if (dateFilter === 'Today') {
          if (itemDate.toDateString() !== now.toDateString()) return false;
        } else if (dateFilter === 'This Week') {
          const diffDays = (now.getTime() - itemDate.getTime()) / (1000 * 3600 * 24);
          if (diffDays > 7) return false;
        } else if (dateFilter === 'This Month') {
          if (itemDate.getMonth() !== now.getMonth() || itemDate.getFullYear() !== now.getFullYear()) return false;
        }
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.userName.toLowerCase().includes(q);
        const matchesEmail = item.userEmail.toLowerCase().includes(q);
        const matchesID = item.id.toLowerCase().includes(q);
        const matchesDept = (item.department || '').toLowerCase().includes(q);
        const matchesLiked = item.written.likedMost.toLowerCase().includes(q);
        const matchesComments = item.written.additionalComments.toLowerCase().includes(q);
        const matchesBug = (item.bugReport.bugDescription || '').toLowerCase().includes(q);

        if (!matchesName && !matchesEmail && !matchesID && !matchesDept && !matchesLiked && !matchesComments && !matchesBug) {
          return false;
        }
      }

      return true;
    });
  }, [feedbackList, roleFilter, dateFilter, ratingFilter, statusFilter, searchQuery]);

  // Analytics Computation
  const analytics = useMemo(() => {
    const totalCount = feedbackList.length;
    if (totalCount === 0) {
      return {
        overallAverage: 5.0,
        csatScore: 100,
        studentAvg: 5.0,
        teacherAvg: 5.0,
        bugsCount: 0,
        categoryMeans: {} as Record<keyof CategoryRatings, number>,
        topRequestedFeatures: [],
        bugBreakdown: {} as Record<string, number>,
        ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
      };
    }

    const sumAvg = feedbackList.reduce((acc, curr) => acc + curr.averageRating, 0);
    const overallAverage = Math.round((sumAvg / totalCount) * 100) / 100;

    // Satisfied users = rating >= 4.0
    const satisfiedCount = feedbackList.filter(f => f.averageRating >= 4.0).length;
    const csatScore = Math.round((satisfiedCount / totalCount) * 100);

    // Student vs Teacher Avg
    const students = feedbackList.filter(f => f.userRole === 'Student');
    const teachers = feedbackList.filter(f => f.userRole === 'Teacher');

    const studentAvg = students.length > 0
      ? Math.round((students.reduce((a, b) => a + b.averageRating, 0) / students.length) * 100) / 100
      : 5.0;

    const teacherAvg = teachers.length > 0
      ? Math.round((teachers.reduce((a, b) => a + b.averageRating, 0) / teachers.length) * 100) / 100
      : 5.0;

    // Category Mean Scores
    const categoryMeans: Record<keyof CategoryRatings, number> = {} as any;
    CATEGORIES_CONFIG.forEach(cat => {
      const totalCatRating = feedbackList.reduce((sum, item) => sum + (item.ratings[cat.key] || 5), 0);
      categoryMeans[cat.key] = Math.round((totalCatRating / totalCount) * 10) / 10;
    });

    // Bugs
    const bugsList = feedbackList.filter(f => f.bugReport.isBugReport);
    const bugsCount = bugsList.length;
    const bugBreakdown: Record<string, number> = {};
    bugsList.forEach(b => {
      const cat = b.bugReport.bugCategory || 'Other';
      bugBreakdown[cat] = (bugBreakdown[cat] || 0) + 1;
    });

    // Rating Distribution
    const ratingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    feedbackList.forEach(f => {
      const star = Math.min(5, Math.max(1, Math.round(f.averageRating))) as 1 | 2 | 3 | 4 | 5;
      ratingDistribution[star] = (ratingDistribution[star] || 0) + 1;
    });

    // Extract Top Feature Requests
    const featureRequests = feedbackList
      .map(f => f.written.newFeatureRequested || f.written.featureNeedsImprovement)
      .filter(f => f && f.trim().length > 3);

    return {
      overallAverage,
      csatScore,
      studentAvg,
      teacherAvg,
      bugsCount,
      categoryMeans,
      featureRequests,
      bugBreakdown,
      ratingDistribution
    };
  }, [feedbackList]);

  // Export Feedback Records to CSV / Excel
  const handleExportCSV = () => {
    const headers = [
      'Ticket ID', 'Role', 'Name', 'Email', 'Department', 'Faculty', 
      'Average Rating', 'Overall Exp', 'Dashboard UI', 'Seat Alloc Exp', 
      'QR Speed', 'Liked Most', 'Problems Faced', 'Feature Request', 
      'Is Bug', 'Bug Category', 'Bug Severity', 'Status', 'Submitted At'
    ];

    const rows = feedbackList.map(f => [
      `"${f.id}"`,
      `"${f.userRole}"`,
      `"${f.userName}"`,
      `"${f.userEmail}"`,
      `"${f.department || ''}"`,
      `"${f.faculty || ''}"`,
      f.averageRating,
      f.ratings.overallExperience,
      f.ratings.dashboardDesign,
      f.ratings.seatAllocationExperience,
      f.ratings.qrVerification,
      `"${(f.written.likedMost || '').replace(/"/g, '""')}"`,
      `"${(f.written.problemsFaced || '').replace(/"/g, '""')}"`,
      `"${(f.written.newFeatureRequested || '').replace(/"/g, '""')}"`,
      f.bugReport.isBugReport ? 'YES' : 'NO',
      `"${f.bugReport.bugCategory || ''}"`,
      `"${f.bugReport.bugSeverity || ''}"`,
      `"${f.status}"`,
      `"${new Date(f.submittedAt).toLocaleDateString()}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `MenteX_Feedback_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Printable PDF Export Trigger
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-amber-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute left-1/2 top-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-black tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              MenteX ERP Quality Assurance Center
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Feedback & Continuous Improvement Hub
            </h1>
            <p className="text-xs sm:text-sm text-orange-100 leading-relaxed font-medium">
              Empowering Students and Faculty to shape the future of MenteX. Rate experience metrics, suggest new capabilities, or submit bug reports directly to university administration.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2.5 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/20 text-xs font-bold rounded-2xl transition-all cursor-pointer flex items-center gap-2"
            >
              <FileSpreadsheet className="w-4 h-4 text-amber-200" />
              Export Excel / CSV
            </button>

            <button
              onClick={handleExportPDF}
              className="px-4 py-2.5 bg-white text-orange-900 hover:bg-orange-50 text-xs font-extrabold rounded-2xl shadow-lg transition-all cursor-pointer flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-orange-600" />
              Print PDF Report
            </button>
          </div>
        </div>

        {/* TOP METRICS SUMMARY STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/20 text-white">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5">
            <span className="text-[10px] font-bold text-orange-100 uppercase tracking-wider block">CSAT Satisfaction</span>
            <span className="text-xl sm:text-2xl font-black">{analytics.csatScore}%</span>
            <span className="text-[10px] text-emerald-200 block font-semibold mt-0.5">High Quality Rating</span>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5">
            <span className="text-[10px] font-bold text-orange-100 uppercase tracking-wider block">Avg System Rating</span>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-xl sm:text-2xl font-black">{analytics.overallAverage}</span>
              <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span className="text-xs text-orange-100">/ 5.0</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5">
            <span className="text-[10px] font-bold text-orange-100 uppercase tracking-wider block">Total Submissions</span>
            <span className="text-xl sm:text-2xl font-black">{feedbackList.length}</span>
            <span className="text-[10px] text-orange-100 block font-semibold mt-0.5">Student & Faculty Logs</span>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5">
            <span className="text-[10px] font-bold text-orange-100 uppercase tracking-wider block">Open Bug Reports</span>
            <span className="text-xl sm:text-2xl font-black">{analytics.bugsCount}</span>
            <span className="text-[10px] text-amber-200 block font-semibold mt-0.5">Under Active Review</span>
          </div>
        </div>
      </div>

      {/* MODULE NAVIGATION TAB BAR */}
      <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-800 pb-2 overflow-x-auto">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('submit')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'submit'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-800'
            }`}
          >
            <Send className="w-4 h-4" />
            Submit Feedback & Ratings
          </button>

          <button
            onClick={() => setActiveTab('directory')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'directory'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-800'
            }`}
          >
            <MessageSquareHeart className="w-4 h-4" />
            Feedback Directory ({filteredRecords.length})
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'analytics'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Executive Analytics & CSAT
          </button>

          <button
            onClick={() => setActiveTab('bugs')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'bugs'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-800'
            }`}
          >
            <Bug className="w-4 h-4 text-amber-500" />
            Bug Reports Board ({analytics.bugsCount})
          </button>
        </div>

        <span className="text-xs text-gray-400 font-mono font-semibold hidden md:inline">
          Logged in as: <strong className="text-gray-700 dark:text-gray-200">{currentUserEmail}</strong> ({currentUserRole})
        </span>
      </div>

      {/* ========================================================= */}
      {/* TAB 1: SUBMIT FEEDBACK & BUG REPORT FORM */}
      {/* ========================================================= */}
      {activeTab === 'submit' && (
        <form onSubmit={handleSubmitFeedback} className="space-y-6 animate-in fade-in duration-300">
          
          {/* USER IDENTITY & ROLE SELECTION CARD */}
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-orange-600" />
                  1. Respondent Information
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Your institutional identity is automatically detected from your active session.
                </p>
              </div>

              {/* Role Toggle Switch */}
              <div className="flex items-center gap-2 bg-gray-100 dark:bg-slate-800 p-1 rounded-2xl border border-gray-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setSubmitUserRole('Student')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                    submitUserRole === 'Student'
                      ? 'bg-orange-600 text-white shadow-xs'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  Student Form
                </button>

                <button
                  type="button"
                  onClick={() => setSubmitUserRole('Teacher')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                    submitUserRole === 'Teacher'
                      ? 'bg-orange-600 text-white shadow-xs'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  Teacher Form
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div>
                <label className="block font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider text-[10px] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={submitUserName}
                  onChange={e => setSubmitUserName(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider text-[10px] mb-1.5">
                  Institutional Email
                </label>
                <input
                  type="email"
                  required
                  value={submitUserEmail}
                  onChange={e => setSubmitUserEmail(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider text-[10px] mb-1.5">
                  Department
                </label>
                <select
                  value={submitDepartment}
                  onChange={e => setSubmitDepartment(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Computer Science">Computer Science</option>
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Cyber Security">Cyber Security</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider text-[10px] mb-1.5">
                  Faculty
                </label>
                <input
                  type="text"
                  readOnly
                  value={submitFaculty}
                  className="w-full bg-gray-100 dark:bg-slate-800/60 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-500 font-semibold cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* 15 CATEGORY 5-STAR RATING MATRIX */}
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                    2. Rate Module Categories (1 to 5 Stars)
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200 text-xs font-mono font-black border border-amber-200">
                    Live Score: {currentFormAverage} / 5.0
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Click on the stars to rate each component of the MenteX University ERP platform.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const maxRatings = { ...ratings };
                    Object.keys(maxRatings).forEach(k => {
                      (maxRatings as any)[k] = 5;
                    });
                    setRatings(maxRatings);
                  }}
                  className="px-3 py-1.5 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 text-amber-700 dark:text-amber-300 text-xs font-bold rounded-xl border border-amber-200 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Set All to 5 Stars
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES_CONFIG.map((cat, idx) => {
                const currentVal = ratings[cat.key];
                return (
                  <div 
                    key={cat.key}
                    className="p-4 bg-gray-50 dark:bg-slate-850 border border-gray-150 dark:border-slate-800 rounded-2xl hover:border-amber-300 dark:hover:border-amber-800/60 transition-all space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono text-gray-400 font-extrabold uppercase block">
                          Cat {idx + 1} of 15
                        </span>
                        <h4 className="text-xs font-extrabold text-gray-900 dark:text-white">
                          {cat.label}
                        </h4>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-1">
                          {cat.desc}
                        </p>
                      </div>

                      <span className="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200 text-xs font-mono font-extrabold shrink-0">
                        {currentVal} ★
                      </span>
                    </div>

                    {/* Interactive 5-Star Selector */}
                    <div className="flex items-center gap-1.5 pt-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setRatings(prev => ({ ...prev, [cat.key]: star }))}
                          className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                            currentVal >= star
                              ? 'bg-amber-500 text-white shadow-xs scale-105'
                              : 'bg-white dark:bg-slate-800 text-gray-300 dark:text-gray-600 hover:text-amber-400 border border-gray-200 dark:border-slate-700'
                          }`}
                          title={`${star} Star - ${star === 5 ? 'Excellent' : star === 4 ? 'Very Good' : star === 3 ? 'Good' : star === 2 ? 'Fair' : 'Poor'}`}
                        >
                          <Star className="w-4 h-4 fill-current" />
                        </button>
                      ))}

                      <span className="text-[10px] font-extrabold text-gray-400 ml-auto uppercase font-mono">
                        {currentVal === 5 ? 'Excellent' : currentVal === 4 ? 'Very Good' : currentVal === 3 ? 'Good' : currentVal === 2 ? 'Fair' : 'Needs Work'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* WRITTEN FEEDBACK QUESTIONS */}
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-5">
            <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
              <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-orange-600" />
                3. Written Experience & Qualitative Questions
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Share details to help university developers understand specific workflow strengths and pain points.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="block font-bold text-gray-800 dark:text-gray-200 mb-1.5">
                  What did you like most about MenteX?
                </label>
                <textarea
                  rows={3}
                  value={written.likedMost}
                  onChange={e => setWritten(prev => ({ ...prev, likedMost: e.target.value }))}
                  placeholder="e.g. Fast QR code verification, 60-seat room allocator, real-time timetable updates..."
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-800 dark:text-gray-200 mb-1.5">
                  What problems or challenges did you face?
                </label>
                <textarea
                  rows={3}
                  value={written.problemsFaced}
                  onChange={e => setWritten(prev => ({ ...prev, problemsFaced: e.target.value }))}
                  placeholder="e.g. Minor delay in SMS notification delivery, PDF margin formatting on Firefox..."
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-800 dark:text-gray-200 mb-1.5">
                  Which existing feature needs improvement?
                </label>
                <textarea
                  rows={3}
                  value={written.featureNeedsImprovement}
                  onChange={e => setWritten(prev => ({ ...prev, featureNeedsImprovement: e.target.value }))}
                  placeholder="e.g. Bulk duty allocation filter options, student seat map zooming speed..."
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-800 dark:text-gray-200 mb-1.5">
                  Which new feature would you like to see?
                </label>
                <textarea
                  rows={3}
                  value={written.newFeatureRequested}
                  onChange={e => setWritten(prev => ({ ...prev, newFeatureRequested: e.target.value }))}
                  placeholder="e.g. Google Calendar auto-sync for exam timetable, WhatsApp invigilation reminders..."
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-gray-800 dark:text-gray-200 mb-1.5 text-xs">
                Any additional comments or general suggestions?
              </label>
              <textarea
                rows={2}
                value={written.additionalComments}
                onChange={e => setWritten(prev => ({ ...prev, additionalComments: e.target.value }))}
                placeholder="Feel free to add any extra observations or recommendations for the administration..."
                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              />
            </div>
          </div>

          {/* BUG REPORT FORM SECTION */}
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <Bug className="w-5 h-5 text-rose-500" />
                  4. Report a Bug or System Anomaly (Optional)
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Did you encounter an unexpected glitch, display error, or performance issue?
                </p>
              </div>

              <label className="flex items-center gap-2 cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={isBugReport}
                  onChange={e => setIsBugReport(e.target.checked)}
                  className="w-4 h-4 text-orange-600 rounded focus:ring-orange-500 cursor-pointer"
                />
                <span className="text-xs font-extrabold text-gray-800 dark:text-gray-200">
                  Include Bug Report Ticket
                </span>
              </label>
            </div>

            {isBugReport && (
              <div className="space-y-4 animate-in fade-in duration-200 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                      Issue Category
                    </label>
                    <select
                      value={bugCategory}
                      onChange={e => setBugCategory(e.target.value as BugCategory)}
                      className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500"
                    >
                      <option value="UI Issue">UI Issue</option>
                      <option value="Performance Issue">Performance Issue</option>
                      <option value="Login Problem">Login Problem</option>
                      <option value="Seat Allocation Issue">Seat Allocation Issue</option>
                      <option value="Timetable Issue">Timetable Issue</option>
                      <option value="QR Issue">QR Issue</option>
                      <option value="Report Generation Issue">Report Generation Issue</option>
                      <option value="Notification Issue">Notification Issue</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                      Severity Level
                    </label>
                    <select
                      value={bugSeverity}
                      onChange={e => setBugSeverity(e.target.value as BugSeverity)}
                      className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500"
                    >
                      <option value="Low">Low - Minor cosmetic flaw</option>
                      <option value="Medium">Medium - Workflow inconvenience</option>
                      <option value="High">High - Major feature hindered</option>
                      <option value="Critical">Critical - System blocking failure</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    Bug Description & Symptoms
                  </label>
                  <textarea
                    rows={3}
                    value={bugDescription}
                    onChange={e => setBugDescription(e.target.value)}
                    placeholder="Describe what happened when the issue occurred..."
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    Steps to Reproduce
                  </label>
                  <input
                    type="text"
                    value={stepsToReproduce}
                    onChange={e => setStepsToReproduce(e.target.value)}
                    placeholder="e.g., 1. Open Seat Allocator -> 2. Select Room 101 -> 3. Click Generate..."
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-3 rounded-2xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                {/* Screenshot File Upload */}
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                    Attach Screenshot (Optional)
                  </label>

                  {screenshotPreview ? (
                    <div className="relative inline-block border border-gray-200 dark:border-slate-700 rounded-2xl overflow-hidden p-2 bg-gray-50 dark:bg-slate-800">
                      <img 
                        src={screenshotPreview} 
                        alt="Screenshot preview" 
                        className="h-28 object-cover rounded-xl" 
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setScreenshotFile(null);
                          setScreenshotPreview(null);
                        }}
                        className="absolute top-3 right-3 p-1.5 bg-rose-600 text-white rounded-full shadow-md hover:bg-rose-700 transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="border-2 border-dashed border-gray-300 dark:border-slate-700 hover:border-orange-500 dark:hover:border-orange-400 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all bg-gray-50 dark:bg-slate-850">
                      <Upload className="w-6 h-6 text-gray-400 mb-1" />
                      <span className="font-extrabold text-xs text-gray-700 dark:text-gray-300">
                        Click to upload screenshot
                      </span>
                      <span className="text-[10px] text-gray-400 mt-0.5">
                        PNG, JPG or WEBP (Max 5MB)
                      </span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleScreenshotChange} 
                        className="hidden" 
                      />
                    </label>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* FORM VALIDATION ERROR MESSAGE */}
          {formValidationMessage && (
            <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-2xl text-xs text-rose-800 dark:text-rose-200 font-extrabold flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
              {formValidationMessage}
            </div>
          )}

          {/* SUBMIT BUTTON FOOTER */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-gray-400 font-semibold hidden sm:inline">
              ✓ Submissions are securely encrypted and reviewed by University Quality Assurance.
            </span>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-4 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 disabled:opacity-50 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-orange-600/20 flex items-center gap-2 transition-all cursor-pointer ml-auto"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Encrypting & Submitting Feedback...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Submit Official Feedback
                </>
              )}
            </button>
          </div>

        </form>
      )}

      {/* ========================================================= */}
      {/* TAB 2: ADMIN FEEDBACK DIRECTORY & MANAGEMENT TABLE */}
      {/* ========================================================= */}
      {activeTab === 'directory' && (
        <div className="space-y-5 animate-in fade-in duration-300">
          
          {/* SEARCH & FILTERS CONTROL BAR */}
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              
              {/* Search Bar */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search by name, email, department, or comment keyword..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              {/* Filters Group */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                
                {/* Role Filter */}
                <select
                  value={roleFilter}
                  onChange={e => setRoleFilter(e.target.value as any)}
                  className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-3 py-2 rounded-xl text-gray-800 dark:text-gray-200 cursor-pointer"
                >
                  <option value="All">All User Roles</option>
                  <option value="Student">Students Only</option>
                  <option value="Teacher">Teachers Only</option>
                </select>

                {/* Rating Filter */}
                <select
                  value={ratingFilter}
                  onChange={e => setRatingFilter(e.target.value as any)}
                  className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-3 py-2 rounded-xl text-gray-800 dark:text-gray-200 cursor-pointer"
                >
                  <option value="All">All Ratings</option>
                  <option value="5">5 Stars (Excellent)</option>
                  <option value="4">4 Stars (Very Good)</option>
                  <option value="3">3 Stars (Good)</option>
                  <option value="2">2 Stars (Fair)</option>
                  <option value="1">1 Star (Poor)</option>
                </select>

                {/* Status Filter */}
                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value as any)}
                  className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-3 py-2 rounded-xl text-gray-800 dark:text-gray-200 cursor-pointer"
                >
                  <option value="All">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Planned">Planned</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>

                {/* Date Filter */}
                <select
                  value={dateFilter}
                  onChange={e => setDateFilter(e.target.value as any)}
                  className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-3 py-2 rounded-xl text-gray-800 dark:text-gray-200 cursor-pointer"
                >
                  <option value="All Time">All Time</option>
                  <option value="Today">Today</option>
                  <option value="This Week">This Week</option>
                  <option value="This Month">This Month</option>
                </select>

              </div>
            </div>
          </div>

          {/* FEEDBACK DATA TABLE */}
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 dark:bg-slate-800/80 uppercase text-[10px] font-extrabold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-800">
                  <tr>
                    <th className="p-4">Ticket ID</th>
                    <th className="p-4">User Identity</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4">Highlights</th>
                    <th className="p-4">Bug Ticket</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800 font-medium">
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-12 text-center text-gray-400">
                        <MessageSquareHeart className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                        No feedback records match the selected filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map(record => (
                      <tr key={record.id} className="hover:bg-orange-50/30 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-4 font-mono font-extrabold text-orange-600 dark:text-orange-400">
                          {record.id}
                        </td>

                        <td className="p-4">
                          <span className="font-bold text-gray-900 dark:text-white block">
                            {record.userName}
                          </span>
                          <span className="text-[10px] text-gray-400 block font-mono">
                            {record.userEmail}
                          </span>
                        </td>

                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            record.userRole === 'Student' 
                              ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300' 
                              : 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300'
                          }`}>
                            {record.userRole}
                          </span>
                        </td>

                        <td className="p-4">
                          <div className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400 font-mono">
                            <span>{record.averageRating}</span>
                            <Star className="w-3.5 h-3.5 fill-current" />
                          </div>
                        </td>

                        <td className="p-4 max-w-xs">
                          <p className="line-clamp-2 text-[11px] text-gray-700 dark:text-gray-300">
                            {record.written.likedMost || record.written.additionalComments || 'General feedback submission'}
                          </p>
                        </td>

                        <td className="p-4">
                          {record.bugReport.isBugReport ? (
                            <span className="px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-extrabold flex items-center gap-1 w-fit">
                              <Bug className="w-3 h-3" />
                              {record.bugReport.bugCategory}
                            </span>
                          ) : (
                            <span className="text-gray-300 text-[10px]">None</span>
                          )}
                        </td>

                        <td className="p-4">
                          <select
                            value={record.status}
                            onChange={e => handleUpdateStatus(record.id, e.target.value as FeedbackStatus)}
                            className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold border cursor-pointer ${
                              record.status === 'New'
                                ? 'bg-blue-50 text-blue-700 border-blue-200'
                                : record.status === 'Under Review'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : record.status === 'Planned'
                                ? 'bg-purple-50 text-purple-700 border-purple-200'
                                : record.status === 'Resolved'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-gray-100 text-gray-600 border-gray-200'
                            }`}
                          >
                            <option value="New">New</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Planned">Planned</option>
                            <option value="Resolved">Resolved</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>

                        <td className="p-4 text-right">
                          <button
                            onClick={() => setSelectedRecord(record)}
                            className="px-3 py-1.5 bg-gray-100 dark:bg-slate-800 hover:bg-orange-600 hover:text-white text-gray-700 dark:text-gray-300 font-bold rounded-xl text-[11px] transition-all cursor-pointer inline-flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            View
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 3: EXECUTIVE ANALYTICS & CSAT CHARTS */}
      {/* ========================================================= */}
      {activeTab === 'analytics' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* STATS CARDS ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase text-gray-400 tracking-wider">Overall CSAT Score</span>
                <Smile className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="text-3xl font-black text-gray-900 dark:text-white">
                {analytics.csatScore}%
              </div>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
                Satisfied Users (Rating ≥ 4.0 Stars)
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase text-gray-400 tracking-wider">Student Satisfaction</span>
                <Users className="w-5 h-5 text-blue-500" />
              </div>
              <div className="text-3xl font-black text-gray-900 dark:text-white">
                {analytics.studentAvg} / 5.0
              </div>
              <p className="text-[11px] text-blue-600 dark:text-blue-400 font-bold">
                Average across Student respondents
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase text-gray-400 tracking-wider">Faculty Satisfaction</span>
                <GraduationCap className="w-5 h-5 text-purple-500" />
              </div>
              <div className="text-3xl font-black text-gray-900 dark:text-white">
                {analytics.teacherAvg} / 5.0
              </div>
              <p className="text-[11px] text-purple-600 dark:text-purple-400 font-bold">
                Average across Faculty respondents
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase text-gray-400 tracking-wider">Bugs & Anomalies</span>
                <Bug className="w-5 h-5 text-rose-500" />
              </div>
              <div className="text-3xl font-black text-gray-900 dark:text-white">
                {analytics.bugsCount}
              </div>
              <p className="text-[11px] text-rose-600 dark:text-rose-400 font-bold">
                Reported UI or system issues
              </p>
            </div>
          </div>

          {/* VISUAL CHARTS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Chart 1: 15 Categories Average Rating Progress Bars */}
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
              <div>
                <h3 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-orange-600" />
                  Category Score Breakdown (15 Modules)
                </h3>
                <p className="text-xs text-gray-400">
                  Mean rating calculated across all logged submissions.
                </p>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto pr-1 custom-scrollbar text-xs">
                {CATEGORIES_CONFIG.map(cat => {
                  const val = analytics.categoryMeans[cat.key] || 5.0;
                  const pct = (val / 5.0) * 100;
                  return (
                    <div key={cat.key} className="space-y-1">
                      <div className="flex justify-between font-bold">
                        <span className="text-gray-800 dark:text-gray-200">{cat.label}</span>
                        <span className="font-mono text-orange-600 dark:text-orange-400">{val} / 5.0</span>
                      </div>
                      <div className="w-full bg-gray-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chart 2: Rating Star Distribution Pie/Bar & Requested Features */}
            <div className="space-y-6">
              
              {/* Rating Star Distribution */}
              <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
                <h3 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <PieChart className="w-4 h-4 text-amber-500" />
                  Star Rating Distribution
                </h3>

                <div className="space-y-2 text-xs">
                  {[5, 4, 3, 2, 1].map(star => {
                    const cnt = (analytics.ratingDistribution as any)[star] || 0;
                    const total = feedbackList.length || 1;
                    const pct = Math.round((cnt / total) * 100);
                    return (
                      <div key={star} className="flex items-center gap-3 font-semibold">
                        <span className="w-16 font-mono text-amber-600 dark:text-amber-400 flex items-center gap-1 shrink-0">
                          {star} Stars <Star className="w-3 h-3 fill-current" />
                        </span>

                        <div className="flex-1 bg-gray-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-amber-500 rounded-full transition-all duration-500" 
                            style={{ width: `${pct}%` }} 
                          />
                        </div>

                        <span className="w-12 text-right font-mono text-gray-500 shrink-0">
                          {cnt} ({pct}%)
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Most Requested Features Leaderboard */}
              <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
                <h3 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-500" />
                  Top User Feature Requests
                </h3>

                <div className="space-y-2 text-xs">
                  {analytics.featureRequests.slice(0, 5).map((req, i) => (
                    <div key={i} className="p-3 bg-gray-50 dark:bg-slate-850 rounded-2xl border border-gray-150 dark:border-slate-800 flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-lg bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 font-mono font-black flex items-center justify-center shrink-0">
                        #{i + 1}
                      </span>
                      <p className="text-gray-800 dark:text-gray-200 font-medium">
                        {req}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 4: BUG REPORTS KANBAN / LIST BOARD */}
      {/* ========================================================= */}
      {activeTab === 'bugs' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                  <Bug className="w-5 h-5 text-rose-500" />
                  Bug Reports & Anomaly Board
                </h2>
                <p className="text-xs text-gray-500">
                  Track, investigate, and resolve user-submitted technical issues and interface glitches.
                </p>
              </div>

              <span className="px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-mono font-extrabold">
                {feedbackList.filter(f => f.bugReport.isBugReport).length} Total Bugs
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              {feedbackList.filter(f => f.bugReport.isBugReport).map(item => (
                <div 
                  key={item.id} 
                  className="p-5 bg-gray-50 dark:bg-slate-850 border border-gray-200 dark:border-slate-800 rounded-3xl space-y-3 hover:border-rose-300 dark:hover:border-rose-900/60 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-extrabold text-orange-600">{item.id}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      item.bugReport.bugSeverity === 'Critical' 
                        ? 'bg-rose-600 text-white' 
                        : item.bugReport.bugSeverity === 'High' 
                        ? 'bg-rose-100 text-rose-700' 
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {item.bugReport.bugSeverity || 'Medium'} Severity
                    </span>
                  </div>

                  <div>
                    <span className="px-2 py-0.5 rounded bg-gray-200 dark:bg-slate-800 text-gray-700 dark:text-gray-300 text-[10px] font-bold">
                      {item.bugReport.bugCategory}
                    </span>
                    <p className="font-bold text-gray-900 dark:text-white mt-1.5 leading-snug">
                      {item.bugReport.bugDescription}
                    </p>
                  </div>

                  {item.bugReport.stepsToReproduce && (
                    <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-gray-150 dark:border-slate-800 text-[11px] text-gray-500">
                      <strong>Steps:</strong> {item.bugReport.stepsToReproduce}
                    </div>
                  )}

                  {item.bugReport.screenshotUrl && (
                    <div className="mt-2">
                      <img 
                        src={item.bugReport.screenshotUrl} 
                        alt="Bug Screenshot" 
                        className="h-28 w-full object-cover rounded-xl border border-gray-200 dark:border-slate-700" 
                      />
                    </div>
                  )}

                  <div className="pt-2 border-t border-gray-200 dark:border-slate-800 flex items-center justify-between text-[11px]">
                    <span className="text-gray-400 font-mono">{item.userName} ({item.userRole})</span>
                    <button
                      onClick={() => setSelectedRecord(item)}
                      className="text-orange-600 font-extrabold hover:underline"
                    >
                      Inspect Detail →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* THANK YOU MODAL POST-SUBMISSION */}
      {/* ========================================================= */}
      <AnimatePresence>
        {showThankYouModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full border border-gray-200 dark:border-slate-800 p-8 text-center space-y-4 shadow-2xl relative"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <span className="px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 font-mono text-xs font-black">
                Ticket Reference: {latestSubmittedTicketId}
              </span>

              <h3 className="text-xl font-black text-gray-900 dark:text-white">
                Feedback Received!
              </h3>

              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                Thank you for helping improve MenteX. Your feedback has been received and will be reviewed by the administration.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setShowThankYouModal(false)}
                  className="w-full py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-extrabold text-xs rounded-2xl shadow-md cursor-pointer transition-all"
                >
                  Done & Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* DETAILED FEEDBACK INSPECTION MODAL */}
      {/* ========================================================= */}
      <AnimatePresence>
        {selectedRecord && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] border border-gray-200 dark:border-slate-800 overflow-y-auto p-6 space-y-5 shadow-2xl relative custom-scrollbar"
            >
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] font-mono text-orange-600 font-black uppercase">
                    Feedback Record Detail
                  </span>
                  <h3 className="text-base font-black text-gray-900 dark:text-white">
                    {selectedRecord.id} — {selectedRecord.userName} ({selectedRecord.userRole})
                  </h3>
                </div>

                <button
                  onClick={() => setSelectedRecord(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-xl cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Ratings Summary */}
              <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-2xl flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-amber-900 dark:text-amber-200 block">Overall Score Rating</span>
                  <span className="text-gray-500">Submitted on {new Date(selectedRecord.submittedAt).toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1 font-mono font-black text-lg text-amber-600">
                  <span>{selectedRecord.averageRating}</span>
                  <Star className="w-5 h-5 fill-current" />
                </div>
              </div>

              {/* Written Responses */}
              <div className="space-y-3 text-xs">
                {selectedRecord.written.likedMost && (
                  <div>
                    <span className="font-bold text-gray-500 uppercase text-[10px] block">Liked Most</span>
                    <p className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl text-gray-800 dark:text-gray-200 font-medium mt-1">
                      {selectedRecord.written.likedMost}
                    </p>
                  </div>
                )}

                {selectedRecord.written.problemsFaced && (
                  <div>
                    <span className="font-bold text-gray-500 uppercase text-[10px] block">Problems Faced</span>
                    <p className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl text-gray-800 dark:text-gray-200 font-medium mt-1">
                      {selectedRecord.written.problemsFaced}
                    </p>
                  </div>
                )}

                {selectedRecord.written.newFeatureRequested && (
                  <div>
                    <span className="font-bold text-gray-500 uppercase text-[10px] block">New Feature Requested</span>
                    <p className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl text-gray-800 dark:text-gray-200 font-medium mt-1">
                      {selectedRecord.written.newFeatureRequested}
                    </p>
                  </div>
                )}
              </div>

              {/* Bug Detail if Present */}
              {selectedRecord.bugReport.isBugReport && (
                <div className="p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-2xl space-y-2 text-xs text-rose-900 dark:text-rose-200">
                  <div className="font-bold flex items-center gap-1.5 text-rose-700">
                    <Bug className="w-4 h-4" />
                    Bug Report Detail ({selectedRecord.bugReport.bugCategory} - {selectedRecord.bugReport.bugSeverity} Severity)
                  </div>
                  <p>{selectedRecord.bugReport.bugDescription}</p>
                </div>
              )}

              {/* Admin Notes Field */}
              <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-slate-800">
                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">
                  Administrative Review Notes
                </label>
                <textarea
                  rows={2}
                  value={selectedRecord.adminNotes || ''}
                  onChange={e => setSelectedRecord({ ...selectedRecord, adminNotes: e.target.value })}
                  placeholder="Enter resolution notes or review instructions..."
                  className="w-full p-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedRecord.id, selectedRecord.status, selectedRecord.adminNotes)}
                  className="px-4 py-2 bg-orange-600 text-white font-bold text-xs rounded-xl hover:bg-orange-700 transition-colors cursor-pointer"
                >
                  Save Notes & Status
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
