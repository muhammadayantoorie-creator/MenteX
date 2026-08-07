import React, { lazy, Suspense, useState, useEffect } from 'react';
import { 
  Bell, Search, Moon, Sun, Shield, 
  Menu, HelpCircle, Activity, Landmark, Sparkles, UserCheck, X 
} from 'lucide-react';

import { 
  INITIAL_STUDENTS, INITIAL_TEACHERS, INITIAL_ROOMS, 
  INITIAL_EXAMS, INITIAL_ACTIVITIES, DEFAULT_SETTINGS,
  INITIAL_SEAT_ALLOCATION_PLANS, INITIAL_TEACHER_DUTIES,
  DEPARTMENTS
} from './data';
import { DEMO_STUDENTS, DEMO_TEACHERS, DEMO_ROOMS, DEMO_EXAMS, DEMO_DUTIES, DEMO_ACTIVITIES } from './demoData';
import { Student, Teacher, Room, Exam, RecentActivity, SystemSettings, Seat, TeacherDuty, AppTheme } from './types';
import { auth, onAuthStateChanged, logoutFirebaseUser } from './lib/firebase';
import { authApi } from './services/apiClient';

// Modular view components
import AuthPage from './components/AuthPage';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
const FacultyTreeView = lazy(() => import('./components/FacultyTreeView'));
const StudentTable = lazy(() => import('./components/StudentTable'));
const TeacherList = lazy(() => import('./components/TeacherList'));
const RoomGrid = lazy(() => import('./components/RoomGrid'));
const ExamScheduler = lazy(() => import('./components/ExamScheduler'));
const SeatAllocator = lazy(() => import('./components/SeatAllocator'));
const TeacherDutyAlloc = lazy(() => import('./components/TeacherDutyAlloc'));
const StudentPortal = lazy(() => import('./components/StudentPortal'));
const TeacherPortal = lazy(() => import('./components/TeacherPortal'));
const ReportsView = lazy(() => import('./components/ReportsView'));
const CommunicationPanel = lazy(() => import('./components/CommunicationPanel'));
const SettingsPanel = lazy(() => import('./components/SettingsPanel'));
const SearchOverlay = lazy(() => import('./components/SearchOverlay'));
const ExamManagementView = lazy(() => import('./components/ExamManagementView'));
const AIExamFlowAssistant = lazy(() => import('./components/AIExamFlowAssistant'));
const FeedbackCenterModal = lazy(() => import('./components/FeedbackCenterModal'));
const FeedbackImprovementCenter = lazy(() => import('./components/FeedbackImprovementCenter'));
const BackupRestoreModal = lazy(() => import('./components/BackupRestoreModal'));
const AuditLogModal = lazy(() => import('./components/AuditLogModal'));
const ConflictDetectorModal = lazy(() => import('./components/ConflictDetectorModal'));
const VisualSeatMapEditorModal = lazy(() => import('./components/VisualSeatMapEditorModal'));
const TwoFactorModal = lazy(() => import('./components/TwoFactorModal'));
const BulkImportExportModal = lazy(() => import('./components/BulkImportExportModal'));
const NotificationSchedulerModal = lazy(() => import('./components/NotificationSchedulerModal'));
const AdvancedAnalyticsModal = lazy(() => import('./components/AdvancedAnalyticsModal'));
const UniversityBrandingModal = lazy(() => import('./components/UniversityBrandingModal'));
const SmartReportCenterModal = lazy(() => import('./components/SmartReportCenterModal'));
const SystemHealthMonitorModal = lazy(() => import('./components/SystemHealthMonitorModal'));
const SystemHealthDashboardView = lazy(() => import('./components/SystemHealthDashboardView'));
const CoECommandCenterView = lazy(() => import('./components/CoECommandCenterView'));
const SeatSimulatorModal = lazy(() => import('./components/SeatSimulatorModal'));
const CampusNavigationModal = lazy(() => import('./components/CampusNavigationModal'));
const TemplateManagerModal = lazy(() => import('./components/TemplateManagerModal'));
const BulkPrintCenterModal = lazy(() => import('./components/BulkPrintCenterModal'));
const LiveCommandCenterModal = lazy(() => import('./components/LiveCommandCenterModal'));
const DigitalDocumentCenterModal = lazy(() => import('./components/DigitalDocumentCenterModal'));
const EnterpriseSecurityModal = lazy(() => import('./components/EnterpriseSecurityModal'));
import MentexLogo from './components/MentexLogo';
import MentexBrandShowcaseModal from './components/MentexBrandShowcaseModal';

export default function App() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUserRole, setCurrentUserRole] = useState<'Admin' | 'Student' | 'Teacher'>('Admin');
  const [currentUserEmail, setCurrentUserEmail] = useState('registrar@university.edu');
  const [showMentexBrandModal, setShowMentexBrandModal] = useState(false);

  // Navigation tab states
  const [currentTab, setCurrentTab] = useState<string>('Dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Global live database states
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [teachers, setTeachers] = useState<Teacher[]>(INITIAL_TEACHERS);
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [exams, setExams] = useState<Exam[]>(INITIAL_EXAMS);
  const [duties, setDuties] = useState<TeacherDuty[]>(INITIAL_TEACHER_DUTIES);
  const [activities, setActivities] = useState<RecentActivity[]>(INITIAL_ACTIVITIES);
  const [settings, setSettings] = useState<SystemSettings>(DEFAULT_SETTINGS);
  
  // Seating grid active states
  const [seatingPlan, setSeatingPlan] = useState<Seat[]>(INITIAL_SEAT_ALLOCATION_PLANS[0].seats);

  // Header notifications states
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);

  // Global system-wide alert state for academic notifications
  const [activeSystemAlert, setActiveSystemAlert] = useState<{
    type: 'tomorrow' | 'room' | 'updated' | 'cancelled' | null;
    subject: string;
    message: string;
    timestamp: string;
  } | null>(null);

  // Auto trigger "Create Exam" form
  const [showCreateExamForm, setShowCreateExamForm] = useState(false);

  // Dynamic system-wide Theme state (Sunrise vs Fresh Mint)
  const [theme, setTheme] = useState<AppTheme>('sunrise');

  // Professional Demo Mode state with Pakistani university dataset
  const [isDemoMode, setIsDemoMode] = useState(false);

  const handleToggleDemoMode = () => {
    setIsDemoMode(prev => {
      const nextState = !prev;
      if (nextState) {
        setStudents(DEMO_STUDENTS);
        setTeachers(DEMO_TEACHERS);
        setRooms(DEMO_ROOMS);
        setExams(DEMO_EXAMS);
        setDuties(DEMO_DUTIES);
        setActivities(prevAct => [
          {
            id: `act-demo-${Date.now()}`,
            type: 'setting',
            message: 'Professional Demo Mode activated: Populated system with realistic Pakistani university sample data.',
            timestamp: new Date().toISOString(),
            user: 'Controller'
          },
          ...prevAct
        ]);
      } else {
        setStudents(INITIAL_STUDENTS);
        setTeachers(INITIAL_TEACHERS);
        setRooms(INITIAL_ROOMS);
        setExams(INITIAL_EXAMS);
        setDuties(INITIAL_TEACHER_DUTIES);
      }
      return nextState;
    });
  };

  const handleToggleTheme = () => {
    setTheme(prev => (prev === 'mint' ? 'sunrise' : 'mint'));
  };

  // Sync Firebase Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true);
        if (user.email) {
          setCurrentUserEmail(user.email);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // Keyboard shortcut help overlay
  const [showShortcutsHelp, setShowShortcutsHelp] = useState(false);

  // Search overlay toggle state
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Modal states for enterprise features
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [showAuditModal, setShowAuditModal] = useState(false);
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [showBrandingModal, setShowBrandingModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showSmartReportModal, setShowSmartReportModal] = useState(false);
  const [showHealthModal, setShowHealthModal] = useState(false);
  const [showConflictModal, setShowConflictModal] = useState(false);
  const [showSeatEditorModal, setShowSeatEditorModal] = useState(false);
  const [showSeatSimulatorModal, setShowSeatSimulatorModal] = useState(false);
  const [showCampusNavModal, setShowCampusNavModal] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showBulkPrintModal, setShowBulkPrintModal] = useState(false);
  const [showLiveCommandModal, setShowLiveCommandModal] = useState(false);
  const [showDocCenterModal, setShowDocCenterModal] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);

  // Enterprise modal listener
  useEffect(() => {
    const handleOpenModal = (e: any) => {
      const modalType = e.detail;
      if (modalType === '2fa') setShow2FAModal(true);
      else if (modalType === 'branding') setShowBrandingModal(true);
      else if (modalType === 'bulk') setShowBulkModal(true);
      else if (modalType === 'notifications') setShowNotificationModal(true);
      else if (modalType === 'analytics') setShowAnalyticsModal(true);
      else if (modalType === 'reports') setShowSmartReportModal(true);
      else if (modalType === 'health') setShowHealthModal(true);
      else if (modalType === 'conflicts') setShowConflictModal(true);
      else if (modalType === 'seat-editor') setShowSeatEditorModal(true);
      else if (modalType === 'seat-simulator') setShowSeatSimulatorModal(true);
      else if (modalType === 'campus-nav') setShowCampusNavModal(true);
      else if (modalType === 'templates') setShowTemplateModal(true);
      else if (modalType === 'bulk-print') setShowBulkPrintModal(true);
      else if (modalType === 'live-command') setShowLiveCommandModal(true);
      else if (modalType === 'doc-center') setShowDocCenterModal(true);
      else if (modalType === 'security-center') setShowSecurityModal(true);
    };

    window.addEventListener('open-enterprise-modal', handleOpenModal);
    return () => window.removeEventListener('open-enterprise-modal', handleOpenModal);
  }, []);

  // Global Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle search with Ctrl+K or Cmd+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
        return;
      }

      // Check if user is typing in input or textarea to avoid false triggers
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      const key = e.key.toLowerCase();
      if (e.altKey) {
        e.preventDefault();
        switch (key) {
          case 'd':
            if (currentUserRole === 'Admin') setCurrentTab('Dashboard');
            break;
          case 'a':
            if (currentUserRole === 'Admin') setCurrentTab('Seat Allocation');
            break;
          case 't':
            if (currentUserRole === 'Admin') setCurrentTab('Teacher Duty Allocation');
            break;
          case 'r':
            if (currentUserRole === 'Admin') setCurrentTab('Reports');
            break;
          case 's':
            if (currentUserRole === 'Admin') setCurrentTab('Student Management');
            break;
          case 'm':
            handleToggleTheme();
            break;
          case 'k':
          case '/':
            setShowShortcutsHelp(prev => !prev);
            break;
          case 'l':
            handleLogout();
            break;
          default:
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentUserRole]);

  // Load theme from setting
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'theme-sunrise', 'theme-mint');
    if (theme === 'mint') {
      root.classList.add('theme-mint');
    } else {
      root.classList.add('theme-sunrise');
    }
  }, [theme]);

  // Handle successful login
  const handleLoginSuccess = (role: 'Admin' | 'Student' | 'Teacher', email: string) => {
    setCurrentUserRole(role);
    setCurrentUserEmail(email);
    setIsAuthenticated(true);
    
    // Auto route to respective portal views
    if (role === 'Student') {
      setCurrentTab('Student Portal');
    } else if (role === 'Teacher') {
      setCurrentTab('Teacher Portal');
    } else {
      setCurrentTab('Dashboard');
    }
    
    addActivity('setting', `User signed in as ${role} (${email})`, role);
  };

  const handleLogout = () => {
    addActivity('setting', `User logged out`, currentUserRole);
    logoutFirebaseUser().catch(err => console.error('Firebase logout error:', err));
    authApi.clear();
    setIsAuthenticated(false);
  };

  // Helper: Append audit logs
  const addActivity = (type: RecentActivity['type'], message: string, user: string) => {
    const newAct: RecentActivity = {
      id: `act-${Date.now()}`,
      type,
      message,
      timestamp: new Date().toISOString(),
      user
    };
    setActivities(prev => [newAct, ...prev]);
  };

  // Live database updates
  const handleAddStudent = (newStd: Student) => {
    setStudents(prev => [newStd, ...prev]);
    addActivity('student', `Added student ${newStd.name} to directory`, currentUserRole);
  };

  const handleBulkDeleteStudents = (ids: string[]) => {
    setStudents(prev => prev.filter(s => !ids.includes(s.id)));
    addActivity('student', `Performed bulk deletion of ${ids.length} students`, currentUserRole);
  };

  const handleAddTeacher = (newTch: Teacher) => {
    setTeachers(prev => [newTch, ...prev]);
    addActivity('setting', `Registered teacher ${newTch.name} to database`, currentUserRole);
  };

  const handleAddRoom = (newRm: Room) => {
    setRooms(prev => [newRm, ...prev]);
    addActivity('setting', `Added new exam room ${newRm.roomNumber} (${newRm.building})`, currentUserRole);
  };

  const handleAddExam = (newEx: Exam) => {
    setExams(prev => [newEx, ...prev]);
    addActivity('exam', `Scheduled new exam: ${newEx.courseName} (${newEx.courseCode})`, currentUserRole);
  };

  const handleUpdateDuties = (newDuties: TeacherDuty[]) => {
    setDuties(newDuties);
    addActivity('duty', `Updated invigilator duty assignments`, currentUserRole);
  };

  const handleUpdateSeating = (newSeats: Seat[]) => {
    setSeatingPlan(newSeats);
    
    // Dynamically update room-402's occupied seats count based on studentId presence
    const occupied = newSeats.filter(s => s.studentId).length;
    setRooms(prev => prev.map(r => r.id === 'rm-402' ? { ...r, occupiedSeats: occupied } : r));

    addActivity('allocation', `Updated seat assignments in Room 402 (${occupied} students)`, currentUserRole);
  };

  const handleQuickAddExam = () => {
    setCurrentTab('Exam Scheduling');
    setShowCreateExamForm(true);
  };

  // Unauthenticated viewport
  if (!isAuthenticated) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <Suspense fallback={<div className="min-h-screen grid place-items-center bg-white text-sm font-semibold text-gray-600">Loading workspace...</div>}>
    <div className="min-h-screen bg-transparent dark:bg-slate-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans">
      
      {/* Premium Top Appbar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-orange-200/60 dark:border-slate-800/80 z-40 px-6 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowMentexBrandModal(true)}
            className="flex items-center gap-2.5 p-1.5 px-3 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-emerald-600/40 dark:border-emerald-400/50 shadow-sm drop-shadow-xs ring-2 ring-emerald-500/20 dark:ring-emerald-400/25 hover:ring-emerald-500/40 dark:hover:ring-emerald-400/45 hover:border-emerald-600/70 dark:hover:border-emerald-400/80 transition-all cursor-pointer group shrink-0"
            title="Open MenteX Enterprise Brand System & Guidelines"
          >
            <MentexLogo variant="horizontal" size="sm" showTagline />
          </button>
          <div className="h-7 w-px bg-gray-200 dark:bg-slate-800 hidden sm:block shrink-0" />
          <div>
            <span className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white tracking-tight block leading-tight">National University of Technology</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold uppercase tracking-wider block">NUTECH Terminal Exam Portal</span>
              <span className="text-gray-300 dark:text-slate-700 text-[10px] hidden sm:inline">•</span>
              <button
                onClick={() => setShowMentexBrandModal(true)}
                className="text-[10px] text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-extrabold underline-offset-2 hover:underline hidden sm:inline cursor-pointer"
              >
                MenteX AI Engine
              </button>
            </div>
          </div>
        </div>

        {/* Action center */}
        <div className="flex items-center gap-4">
          
          {/* Universal search trigger */}
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="hidden md:flex bg-[#FCFCFA] dark:bg-slate-900 border border-gray-200/60 dark:border-slate-850 px-3.5 py-1.5 rounded-xl items-center gap-3 text-left w-52 hover:bg-gray-50 dark:hover:bg-slate-800/60 hover:border-gray-300 dark:hover:border-slate-700 hover:shadow-xs transition-all cursor-pointer group select-none"
          >
            <Search className="w-3.5 h-3.5 text-gray-600 dark:text-gray-300 group-hover:text-violet-500 transition-colors shrink-0" />
            <span className="text-xs text-gray-700 dark:text-gray-200 font-semibold flex-1">Search records...</span>
            <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-gray-100 dark:bg-slate-850 border border-gray-300 dark:border-slate-700 rounded text-[9px] font-mono text-gray-800 dark:text-gray-200 font-bold">
              ⌘K
            </kbd>
          </button>

          {/* Mobile search trigger */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="md:hidden p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-850 transition-all cursor-pointer"
            title="Search database"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Professional Demo Mode Switcher */}
          <button 
            onClick={handleToggleDemoMode}
            className={`px-3 py-1.5 rounded-xl border text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 shadow-xs ${
              isDemoMode 
                ? 'bg-amber-500 text-white border-amber-600 shadow-amber-500/20 animate-pulse' 
                : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:bg-gray-200'
            }`}
            title="Toggle Demo Mode with realistic Pakistani university sample dataset"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Demo Mode: {isDemoMode ? 'ON' : 'OFF'}</span>
            <span className="md:hidden">{isDemoMode ? 'DEMO' : 'LIVE'}</span>
          </button>

          {/* Theme Switcher */}
          <button 
            onClick={handleToggleTheme}
            className="px-3 py-1.5 rounded-xl border border-orange-200/60 bg-orange-50/50 hover:bg-orange-100/60 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold"
            title="Switch between Sunrise (Orange) and Fresh Mint (Green) themes"
          >
            {theme === 'mint' ? (
              <>
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline text-emerald-800 font-bold">Fresh Mint</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-orange-600" />
                <span className="hidden sm:inline text-orange-800 font-bold">Sunrise</span>
              </>
            )}
          </button>

          {/* Notifications Alert panel */}
          <div className="relative">
            <button 
              onClick={() => { setShowNotifications(!showNotifications); setUnreadCount(0); }}
              className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-850 transition-all relative cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
              )}
            </button>

            {/* Notifications Dropdown card */}
            {showNotifications && (
              <div className="absolute right-0 mt-3 w-72 bg-white dark:bg-slate-900 border border-gray-200/80 dark:border-slate-800 rounded-2xl shadow-2xl p-4 text-xs z-50 animate-fade-in">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-gray-900 dark:text-white">Recent Updates</span>
                  <button onClick={() => setShowNotifications(false)} className="text-[10px] text-gray-600 dark:text-gray-300 font-bold hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer">Close</button>
                </div>
                <div className="space-y-3">
                  <div className="pb-2 border-b border-gray-100 dark:border-slate-800">
                    <p className="font-semibold text-gray-700 dark:text-gray-300">Blended seating generated successfully for Room 402.</p>
                    <span className="text-[9px] text-violet-500 mt-1 block">10 mins ago</span>
                  </div>
                  <div className="pb-2">
                    <p className="font-semibold text-gray-700 dark:text-gray-300">Master schedule uploaded for terminal terminal sessions.</p>
                    <span className="text-[9px] text-violet-500 mt-1 block">1 hour ago</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile quick look */}
          <div className="flex items-center gap-3 border-l border-gray-200 dark:border-slate-800 pl-4">
            <img 
              src={
                currentUserRole === 'Student' 
                  ? 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=64'
                  : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=64'
              }
              alt={currentUserRole}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full border border-violet-500/20 object-cover"
            />
            <div className="hidden sm:block text-[10px] leading-tight">
              <span className="block font-bold text-gray-900 dark:text-gray-100">
                {currentUserRole === 'Admin' ? 'Registrar Office' : currentUserRole === 'Teacher' ? 'Dr. Muhammad Asif' : 'Muhammad Ahmad'}
              </span>
              <span className="text-gray-600 dark:text-gray-300 font-bold">{currentUserRole} Portal</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Side Nav Container */}
      <div className="pt-16 flex min-h-screen">
        
        {/* Sidebar Component */}
        <Sidebar 
          currentTab={currentTab}
          onTabChange={setCurrentTab}
          currentUserRole={currentUserRole}
          onLogout={handleLogout}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Central view content wrapper */}
        <main 
          className={`flex-1 p-6 md:p-8 overflow-x-hidden transition-all duration-300 ${
            sidebarCollapsed ? 'pl-20' : 'pl-20 md:pl-72'
          }`}
        >
          {/* Dynamic view routers */}
          {currentTab === 'Dashboard' && currentUserRole === 'Admin' && (
            <DashboardView 
              students={students}
              teachers={teachers}
              rooms={rooms}
              exams={exams}
              activities={activities}
              onNavigate={setCurrentTab}
              onAddExamClick={handleQuickAddExam}
            />
          )}

          {currentTab === 'CoE Command Center' && currentUserRole === 'Admin' && (
            <CoECommandCenterView 
              students={students}
              teachers={teachers}
              rooms={rooms}
              exams={exams}
              activities={activities}
              onNavigate={setCurrentTab}
            />
          )}

          {currentTab === 'System Health' && currentUserRole === 'Admin' && (
            <SystemHealthDashboardView 
              students={students}
              teachers={teachers}
              rooms={rooms}
              exams={exams}
              activities={activities}
              onNavigate={setCurrentTab}
            />
          )}

          {currentTab === 'Faculty Structure' && currentUserRole === 'Admin' && (
            <FacultyTreeView departments={DEPARTMENTS} />
          )}

          {currentTab === 'Student Management' && currentUserRole === 'Admin' && (
            <StudentTable 
              students={students}
              onAddStudent={handleAddStudent}
              onBulkDelete={handleBulkDeleteStudents}
            />
          )}

          {currentTab === 'Teacher Management' && currentUserRole === 'Admin' && (
            <TeacherList 
              teachers={teachers}
              onAddTeacher={handleAddTeacher}
            />
          )}

          {currentTab === 'Room Management' && currentUserRole === 'Admin' && (
            <RoomGrid 
              rooms={rooms}
              onAddRoom={handleAddRoom}
            />
          )}

          {currentTab === 'Exam Scheduling' && currentUserRole === 'Admin' && (
            <ExamScheduler 
              exams={exams}
              onAddExam={handleAddExam}
              showCreateOnLoad={showCreateExamForm}
              onCloseCreateOnLoad={() => setShowCreateExamForm(false)}
            />
          )}

          {currentTab === 'Exam Management' && currentUserRole === 'Admin' && (
            <ExamManagementView 
              rooms={rooms}
              exams={exams}
              teachers={teachers}
              students={students}
            />
          )}

          {currentTab === 'Seat Allocation' && (
            <SeatAllocator 
              exams={exams}
              rooms={rooms}
              initialSeats={seatingPlan}
              onUpdateSeats={handleUpdateSeating}
              students={students}
              currentUserRole={currentUserRole}
            />
          )}

          {currentTab === 'Teacher Duty Allocation' && currentUserRole === 'Admin' && (
            <TeacherDutyAlloc 
              teachers={teachers}
              rooms={rooms}
              exams={exams}
              duties={duties}
              onUpdateDuties={handleUpdateDuties}
            />
          )}

          {currentTab === 'Reports' && currentUserRole === 'Admin' && (
            <ReportsView 
              rooms={rooms}
              exams={exams}
              teachers={teachers}
            />
          )}

          {currentTab === 'Communication' && currentUserRole === 'Admin' && (
            <CommunicationPanel 
              students={students}
              exams={exams}
              activeSystemAlert={activeSystemAlert}
              onSetSystemAlert={setActiveSystemAlert}
            />
          )}

          {currentTab === 'Settings' && currentUserRole === 'Admin' && (
            <SettingsPanel 
              settings={settings}
              onUpdateSettings={setSettings}
              activeTheme={theme}
              onChangeTheme={setTheme}
              currentUserRole={currentUserRole}
              onChangeRole={(role) => handleLoginSuccess(role, role === 'Student' ? 'student@university.edu' : role === 'Teacher' ? 'teacher@university.edu' : 'registrar@university.edu')}
            />
          )}

          {(currentTab === 'Feedback Center' || currentTab === 'Feedback & Improvement') && (
            <FeedbackImprovementCenter 
              currentUserRole={currentUserRole}
              currentUserEmail={currentUserEmail}
            />
          )}

          {/* Student Hub Views */}
          {currentTab === 'Student Portal' && (
            <StudentPortal 
              currentStudentEmail={currentUserEmail}
              students={students}
              exams={exams}
              activeSystemAlert={activeSystemAlert}
              onSetSystemAlert={setActiveSystemAlert}
            />
          )}

          {/* Teacher Hub Views */}
          {currentTab === 'Teacher Portal' && (
            <TeacherPortal 
              currentTeacherEmail={currentUserEmail}
              teachers={teachers}
              students={students}
              exams={exams}
              rooms={rooms}
              duties={duties}
            />
          )}

        </main>
      </div>

      {/* Professional Desktop Status Bar with Keyboard Shortcut Indicator */}
      <footer className="fixed bottom-0 left-0 right-0 h-7 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800/80 z-40 px-4 flex items-center justify-between text-[10px] font-mono text-gray-600 dark:text-gray-300 font-medium select-none">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            System Online
          </span>
          <span className="border-l border-gray-200 dark:border-slate-800 pl-3">Role: <strong>{currentUserRole}</strong></span>
          <span className="border-l border-gray-200 dark:border-slate-800 pl-3 hidden sm:inline">Version: <strong>1.4.0 (Enterprise)</strong></span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setCurrentTab('Feedback Center')}
            className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors font-bold flex items-center gap-1 cursor-pointer"
          >
            Feedback
          </button>
          <button 
            onClick={() => setShowAuditModal(true)}
            className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors font-bold flex items-center gap-1 cursor-pointer"
          >
            Audit Logs
          </button>
          <button 
            onClick={() => setShowBackupModal(true)}
            className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors font-bold flex items-center gap-1 cursor-pointer"
          >
            Backup
          </button>
          <button 
            onClick={() => setShowShortcutsHelp(true)}
            className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors font-bold flex items-center gap-1 cursor-pointer border-l border-gray-200 dark:border-slate-800 pl-3"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Hotkeys: <span className="bg-gray-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-gray-500 font-bold border border-gray-200 dark:border-slate-700/50">Alt + K</span>
          </button>
        </div>
      </footer>

      {/* Keyboard Shortcuts Interactive Cheat-sheet Modal */}
      {showShortcutsHelp && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full border border-gray-150 dark:border-slate-800 p-6 shadow-2xl relative animate-fade-in text-xs">
            <button 
              onClick={() => setShowShortcutsHelp(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-2 pb-3 border-b border-gray-100 dark:border-slate-800 mb-4">
              <HelpCircle className="w-5 h-5 text-violet-500" />
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">Desktop Keyboard Shortcuts</h3>
            </div>

            <div className="space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-semibold">Go to Dashboard</span>
                <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded text-[10px] font-mono font-bold shadow-xs">Alt + D</kbd>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-semibold">Seat Allocation Workspace</span>
                <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded text-[10px] font-mono font-bold shadow-xs">Alt + A</kbd>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-semibold">Teacher Duty Panel</span>
                <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded text-[10px] font-mono font-bold shadow-xs">Alt + T</kbd>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-semibold">Students Register</span>
                <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded text-[10px] font-mono font-bold shadow-xs">Alt + S</kbd>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-semibold">Reports & Analytics</span>
                <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded text-[10px] font-mono font-bold shadow-xs">Alt + R</kbd>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-100 dark:border-slate-800">
                <span className="text-gray-500 font-semibold">Toggle Interface Theme</span>
                <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded text-[10px] font-mono font-bold shadow-xs">Alt + M</kbd>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-semibold">Open Shortcut Cheat-sheet</span>
                <kbd className="px-2 py-1 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded text-[10px] font-mono font-bold shadow-xs">Alt + K</kbd>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-semibold">Sign Out from Session</span>
                <kbd className="px-2 py-1 bg-gray-150 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-rose-600 rounded text-[10px] font-mono font-bold shadow-xs">Alt + L</kbd>
              </div>
            </div>

            <div className="mt-5 p-3 bg-violet-50 dark:bg-violet-950/20 rounded-xl text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed text-center font-medium">
              Press combinations globally inside active workspaces to execute instant navigations.
            </div>
          </div>
        </div>
      )}

      {/* Global Command Palette search overlay */}
      <SearchOverlay 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        students={students}
        teachers={teachers}
        rooms={rooms}
        exams={exams}
        currentTab={currentTab}
        onTabChange={setCurrentTab}
      />

      {/* AI MenteX Floating Copilot */}
      <AIExamFlowAssistant 
        currentUserRole={currentUserRole}
        currentUserEmail={currentUserEmail}
        students={students}
        teachers={teachers}
        rooms={rooms}
        exams={exams}
      />

      {/* Feedback Center Modal */}
      <FeedbackCenterModal 
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        currentUserRole={currentUserRole}
        currentUserEmail={currentUserEmail}
      />

      {/* Backup & Restore Modal */}
      <BackupRestoreModal 
        isOpen={showBackupModal}
        onClose={() => setShowBackupModal(false)}
        students={students}
        teachers={teachers}
        rooms={rooms}
        exams={exams}
      />

      {/* Audit Trail Modal */}
      <AuditLogModal 
        isOpen={showAuditModal}
        onClose={() => setShowAuditModal(false)}
        activities={activities}
      />

      {/* 2FA Modal */}
      <TwoFactorModal 
        isOpen={show2FAModal}
        onClose={() => setShow2FAModal(false)}
        userEmail={currentUserEmail}
      />

      {/* Branding Modal */}
      <UniversityBrandingModal 
        isOpen={showBrandingModal}
        onClose={() => setShowBrandingModal(false)}
      />

      {/* MenteX Brand System Showcase Modal */}
      <MentexBrandShowcaseModal
        isOpen={showMentexBrandModal}
        onClose={() => setShowMentexBrandModal(false)}
      />

      {/* Bulk Import / Export Modal */}
      <BulkImportExportModal 
        isOpen={showBulkModal}
        onClose={() => setShowBulkModal(false)}
      />

      {/* Notification Scheduler Modal */}
      <NotificationSchedulerModal 
        isOpen={showNotificationModal}
        onClose={() => setShowNotificationModal(false)}
      />

      {/* Advanced Telemetry Analytics Modal */}
      <AdvancedAnalyticsModal 
        isOpen={showAnalyticsModal}
        onClose={() => setShowAnalyticsModal(false)}
      />

      {/* Smart Report Center Modal */}
      <SmartReportCenterModal 
        isOpen={showSmartReportModal}
        onClose={() => setShowSmartReportModal(false)}
      />

      {/* System Health Monitor Modal */}
      <SystemHealthMonitorModal 
        isOpen={showHealthModal}
        onClose={() => setShowHealthModal(false)}
        students={students}
        teachers={teachers}
        rooms={rooms}
        exams={exams}
        activities={activities}
      />

      {/* Exam Conflict Detector Modal */}
      <ConflictDetectorModal 
        isOpen={showConflictModal}
        onClose={() => setShowConflictModal(false)}
        exams={exams}
        rooms={rooms}
        students={students}
        teachers={teachers}
        seats={seatingPlan}
      />

      {/* Visual Seat Map Editor Modal */}
      <VisualSeatMapEditorModal 
        isOpen={showSeatEditorModal}
        onClose={() => setShowSeatEditorModal(false)}
        selectedRoom={rooms[0] || null}
      />

      {/* Seat Allocation Simulator Modal */}
      <SeatSimulatorModal
        isOpen={showSeatSimulatorModal}
        onClose={() => setShowSeatSimulatorModal(false)}
        rooms={rooms}
        exams={exams}
        students={students}
        teachers={teachers}
      />

      {/* Interactive Campus Pathfinder Modal */}
      <CampusNavigationModal
        isOpen={showCampusNavModal}
        onClose={() => setShowCampusNavModal(false)}
      />

      {/* Email & WhatsApp Notification Template Manager Modal */}
      <TemplateManagerModal
        isOpen={showTemplateModal}
        onClose={() => setShowTemplateModal(false)}
      />

      {/* Enterprise Bulk Print & Batching Center Modal */}
      <BulkPrintCenterModal
        isOpen={showBulkPrintModal}
        onClose={() => setShowBulkPrintModal(false)}
      />

      {/* Live Command & Monitoring Center Modal */}
      <LiveCommandCenterModal
        isOpen={showLiveCommandModal}
        onClose={() => setShowLiveCommandModal(false)}
      />

      {/* Digital Document Center Modal */}
      <DigitalDocumentCenterModal
        isOpen={showDocCenterModal}
        onClose={() => setShowDocCenterModal(false)}
      />

      {/* Enterprise Security Center Modal */}
      <EnterpriseSecurityModal
        isOpen={showSecurityModal}
        onClose={() => setShowSecurityModal(false)}
      />

    </div>
    </Suspense>
  );
}
