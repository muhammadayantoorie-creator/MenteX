import React, { useState, useEffect } from 'react';
import { 
  School, Mail, Lock, Eye, EyeOff, RefreshCw, CheckCircle, Shield, User, 
  ArrowRight, Sparkles, Check, MapPin, Cpu, Layers, Grid, UserCheck, 
  QrCode, Activity, ChevronRight, Play, Globe, HelpCircle, FileText, Bell, 
  Phone, Clock, AlertCircle, Award, CheckCircle2, X, Download, Database, 
  Server, Users, BookOpen, Calendar, Send, Zap, ChevronDown, BarChart3,
  LockKeyhole, Building2, CheckSquare, MessageSquare, ShieldCheck, Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Landing Page Modular Enterprise Components
import { Language, Dictionary } from './landing/LanguageContext';
import AnnouncementBar from './landing/AnnouncementBar';
import WeatherWidget from './landing/WeatherWidget';
import LiveStats from './landing/LiveStats';
import CampusMap from './landing/CampusMap';
import AcademicCalendar from './landing/AcademicCalendar';
import HelpCenter from './landing/HelpCenter';
import SystemTourModal from './landing/SystemTourModal';
import SystemHealth from './landing/SystemHealth';
import SystemAchievements from './landing/SystemAchievements';
import RecentUpdates from './landing/RecentUpdates';
import QuickAccess from './landing/QuickAccess';
import TrustSecurity from './landing/TrustSecurity';
import FeaturesSection from './landing/FeaturesSection';
import HowExamFlowWorks from './landing/HowItWorks';

import MentexLogo from './MentexLogo';
import { signInWithGoogle } from '../lib/firebase';
import { authApi } from '../services/apiClient';

interface AuthPageProps {
  onLoginSuccess: (role: 'Admin' | 'Student' | 'Teacher', email: string) => void;
}

export default function AuthPage({ onLoginSuccess }: AuthPageProps) {
  // Professional Loading Splash Screen States
  const [showSplash, setShowSplash] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);

  // Authentication states
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'Admin' | 'Student' | 'Teacher'>('Admin');
  
  // Sign In states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      setIsGoogleSubmitting(true);
      setSignUpError('');
      const user = await signInWithGoogle();
      if (user) {
        setIsSuccess(true);
        setTimeout(() => {
          onLoginSuccess(selectedRole, user.email || `${selectedRole.toLowerCase()}@university.edu`);
        }, 600);
      }
    } catch (err: any) {
      console.error('Google Sign-In Error:', err);
      setSignUpError(err?.message || 'Google Sign-In failed. Please try again.');
    } finally {
      setIsGoogleSubmitting(false);
    }
  };

  // Sign Up states
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [signUpError, setSignUpError] = useState('');

  // Interactive UI States
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('EN');
  const [showTourModal, setShowTourModal] = useState(false);
  const [activeFeatureModal, setActiveFeatureModal] = useState<any | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const loadingMessages = [
    "Initializing Enterprise Core v4.9.2...",
    "Syncing Campus Spatial Seating Matrix...",
    "Verifying Cryptographic QR Keys...",
    "Connecting Real-Time Infrastructure...",
    "System Operational & Ready!"
  ];

  // Splash Screen progress timer
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowSplash(false), 300);
          return 100;
        }
        return prev + 25;
      });
    }, 150);

    const msgInterval = setInterval(() => {
      setLoadingMessageIndex(prev => (prev + 1) % loadingMessages.length);
    }, 250);

    return () => {
      clearInterval(interval);
      clearInterval(msgInterval);
    };
  }, []);

  // Quick Demo Credentials Fill
  const handleQuickDemoFill = (role: 'Admin' | 'Student' | 'Teacher') => {
    setSelectedRole(role);
    if (role === 'Admin') {
      setEmail('registrar@university.edu');
      setPassword('admin123');
    } else if (role === 'Teacher') {
      setEmail('prof.faisal@university.edu.pk');
      setPassword('admin123');
    } else {
      setEmail('muhammad.ahmad@student.university.edu.pk');
      setPassword('admin123');
    }
  };

  // Sign In submit handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSignUpError('');
    try {
      const session = await authApi.login(email, password);
      setSelectedRole(session.user.role);
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onLoginSuccess(session.user.role, session.user.email);
      }, 600);
    } catch (error) {
      setIsSubmitting(false);
      setSignUpError(error instanceof Error ? error.message : 'Sign in failed. Please try again.');
    }
  };

  // Sign Up submit handler
  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signUpPassword !== signUpConfirmPassword) {
      setSignUpError("Passwords do not match.");
      return;
    }
    if (!agreedTerms) {
      setSignUpError("Please accept the institutional terms and regulations.");
      return;
    }
    
    setSignUpError('');
    setIsSubmitting(true);

    try {
      const session = await authApi.register({
        name: signUpName,
        email: signUpEmail,
        password: signUpPassword,
        role: selectedRole,
      });
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onLoginSuccess(session.user.role, session.user.email);
      }, 700);
    } catch (error) {
      setIsSubmitting(false);
      setSignUpError(error instanceof Error ? error.message : 'Registration failed. Please try again.');
    }
  };

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Password Strength Calculation
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, text: '', color: 'bg-gray-200' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 2) return { score, text: 'Weak', color: 'bg-amber-500' };
    if (score <= 4) return { score, text: 'Good', color: 'bg-teal-600' };
    return { score, text: 'Strong', color: 'bg-emerald-600' };
  };

  const passStrength = getPasswordStrength(signUpPassword);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#FFFDF8] bg-gradient-to-b from-[#FFFDF8] via-[#FFF7ED] via-50% to-[#F2FFF8] text-[#1F2937] font-sans selection:bg-[#DFF8EB] selection:text-[#1F2937] relative">
      
      {/* =========================================================================
         1. LIVE SCROLLING ANNOUNCEMENT TICKER BAR
         ========================================================================= */}
      <AnnouncementBar />

      {/* =========================================================================
         2. PROFESSIONAL LOADING SPLASH SCREEN
         ========================================================================= */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-slate-900 text-white flex flex-col items-center justify-center p-4"
          >
            <div className="text-center space-y-5 max-w-sm">
              <motion.div
                animate={{ scale: [0.97, 1.03, 0.97] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto flex justify-center"
              >
                <MentexLogo variant="appIcon" size="custom" customHeight={80} glow />
              </motion.div>

              <div>
                <MentexLogo variant="horizontal" size="lg" showTagline dark />
              </div>

              {/* Progress Bar & Percentage */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono font-bold text-emerald-200">
                  <span>Loading Engine</span>
                  <span>{loadingProgress}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden p-0.5 border border-slate-700">
                  <div
                    className="bg-gradient-to-r from-[#4CAF88] via-emerald-400 to-[#F59E0B] h-full rounded-full transition-all duration-300"
                    style={{ width: `${loadingProgress}%` }}
                  />
                </div>
                <p className="text-[11px] font-mono text-slate-400 h-4">
                  {loadingMessages[loadingMessageIndex]}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
         3. STICKY ENTERPRISE HEADER WITH WEATHER WIDGET & CONTROLS
         ========================================================================= */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6EFE9] transition-all shadow-xs w-full">
        <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-6 lg:px-8">
          
          {/* Top Tier: Brand, Search, Utilities, Controls */}
          <div className="flex items-center justify-between py-2 sm:py-2.5 gap-2 sm:gap-4 w-full border-b border-[#E6EFE9]/60">
            
            {/* Logo & Institution Branding */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <MentexLogo variant="icon" size="custom" customHeight={38} />
              <div className="shrink-0">
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <span className="font-black text-xs sm:text-base lg:text-lg tracking-tight text-[#1F2937] whitespace-nowrap">
                    {Dictionary.get('brandTitle', selectedLanguage)}
                  </span>
                  <span className="bg-[#DFF8EB] text-[#2E7D5B] text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded border border-[#B3E3CA] uppercase tracking-wider shrink-0 hidden xs:inline-block">
                    Enterprise
                  </span>
                </div>
                <p className="text-[10px] sm:text-xs text-[#6B7280] font-medium hidden sm:block leading-none mt-0.5">
                  {Dictionary.get('subtitle', selectedLanguage)}
                </p>
              </div>
            </div>

            {/* Quick Search */}
            <div className="hidden md:flex items-center gap-2 bg-gray-50 hover:bg-gray-100/90 px-2.5 py-1.5 rounded-xl border border-[#E6EFE9] text-xs text-gray-500 transition-colors w-32 lg:w-48 xl:w-56 shrink">
              <Search className="w-3.5 h-3.5 text-[#2E7D5B] shrink-0" />
              <input 
                type="text" 
                placeholder="Search portal, courses..." 
                className="bg-transparent border-none outline-none text-xs w-full text-gray-700 placeholder:text-gray-400"
                onClick={() => scrollToSection('help-center-section')}
                readOnly
              />
              <kbd className="hidden lg:inline-block text-[9px] bg-white border border-gray-200 px-1.5 py-0.5 rounded text-gray-400 font-mono shrink-0">⌘K</kbd>
            </div>

            {/* Right Cluster: Live Time & Weather, Tour, Lang, Notifications, Profile, Portal Login */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              
              {/* Live Time & Weather Widget */}
              <div className="shrink-0">
                <WeatherWidget compact={true} />
              </div>

              {/* System Tour Button */}
              <button
                onClick={() => setShowTourModal(true)}
                className="bg-[#FFF4E5] hover:bg-[#FED7AA] text-[#B45309] border border-[#FDBA74] px-2 sm:px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-extrabold cursor-pointer shrink-0 whitespace-nowrap shadow-2xs"
                title="Guided Product Tour"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span className="inline">{Dictionary.get('systemTour', selectedLanguage)}</span>
              </button>

              {/* Language Selector */}
              <div className="relative shrink-0 flex items-center">
                <div className="flex items-center gap-1 sm:gap-1.5 bg-gray-100 hover:bg-gray-200 text-[11px] sm:text-xs font-bold text-[#1F2937] px-1.5 sm:px-2.5 py-1.5 rounded-xl border border-[#E6EFE9] transition-colors cursor-pointer">
                  <Globe className="w-3.5 h-3.5 text-[#2E7D5B] shrink-0" />
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value as Language)}
                    className="bg-transparent border-none outline-none cursor-pointer font-bold text-[11px] sm:text-xs text-[#1F2937]"
                  >
                    <option value="EN">EN</option>
                    <option value="UR">UR</option>
                    <option value="AR">AR</option>
                  </select>
                </div>
              </div>

              {/* System Notifications Icon */}
              <button 
                onClick={() => scrollToSection('updates-section')}
                className="relative p-1.5 sm:p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl border border-[#E6EFE9] transition-colors cursor-pointer shrink-0 flex items-center justify-center"
                title="System Updates & Alerts"
              >
                <Bell className="w-3.5 h-3.5 text-[#374151]" />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white animate-pulse" />
              </button>

              {/* Profile Status Pill */}
              <div 
                className="p-1.5 sm:p-2 bg-[#DFF8EB] border border-[#B3E3CA] text-[#2E7D5B] rounded-xl flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#cbf3de] transition-colors"
                title="User Security Profile: Verified"
              >
                <User className="w-3.5 h-3.5 text-[#2E7D5B]" />
              </div>

              {/* Launch / Portal Button */}
              <button
                onClick={() => scrollToSection('auth-portal')}
                className="bg-[#4CAF88] hover:bg-[#3d9874] text-white text-[11px] sm:text-xs font-bold px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl transition-all shadow-xs shadow-[#4CAF88]/20 flex items-center gap-1 sm:gap-1.5 cursor-pointer active:scale-98 shrink-0 whitespace-nowrap"
              >
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>{Dictionary.get('portalLogin', selectedLanguage)}</span>
              </button>
            </div>

          </div>

          {/* Bottom Tier: Main Navigation Bar */}
          <div className="py-1.5 flex items-center justify-center overflow-x-auto no-scrollbar w-full">
            <nav className="flex items-center justify-center gap-1 sm:gap-3 md:gap-6 lg:gap-8 whitespace-nowrap text-xs font-semibold text-[#374151]">
              <button onClick={() => scrollToSection('live-stats-section')} className="hover:text-[#059669] transition-colors cursor-pointer flex items-center gap-1.5 py-1 px-2 rounded-lg hover:bg-[#DFF8EB]/60">
                <Activity className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <span>{Dictionary.get('liveStatus', selectedLanguage)}</span>
              </button>
              <button onClick={() => scrollToSection('campus-map-section')} className="hover:text-[#059669] transition-colors cursor-pointer flex items-center gap-1.5 py-1 px-2 rounded-lg hover:bg-[#DFF8EB]/60">
                <MapPin className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <span>{Dictionary.get('campusMap', selectedLanguage)}</span>
              </button>
              <button onClick={() => scrollToSection('features')} className="hover:text-[#059669] transition-colors cursor-pointer flex items-center gap-1.5 py-1 px-2 rounded-lg hover:bg-[#DFF8EB]/60">
                <Grid className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <span>{Dictionary.get('features', selectedLanguage)}</span>
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="hover:text-[#059669] transition-colors cursor-pointer flex items-center gap-1.5 py-1 px-2 rounded-lg hover:bg-[#DFF8EB]/60">
                <Zap className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <span>How It Works</span>
              </button>
              <button onClick={() => scrollToSection('academic-calendar-section')} className="hover:text-[#059669] transition-colors cursor-pointer flex items-center gap-1.5 py-1 px-2 rounded-lg hover:bg-[#DFF8EB]/60">
                <Calendar className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <span>{Dictionary.get('academicCalendar', selectedLanguage)}</span>
              </button>
              <button onClick={() => scrollToSection('help-center-section')} className="hover:text-[#059669] transition-colors cursor-pointer flex items-center gap-1.5 py-1 px-2 rounded-lg hover:bg-[#DFF8EB]/60">
                <HelpCircle className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <span>{Dictionary.get('helpCenter', selectedLanguage)}</span>
              </button>
            </nav>
          </div>

        </div>
      </header>

      {/* =========================================================================
         4. HERO SECTION WITH EMBEDDED ENTERPRISE AUTH PORTAL
         ========================================================================= */}
      <section className="relative pt-8 pb-16 lg:pt-12 lg:pb-20 overflow-hidden border-b border-[#E6EFE9]">
        {/* Soft Ambient Floating Glow Halos */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-gradient-to-tr from-amber-400/20 via-emerald-400/20 to-orange-400/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-br from-orange-400/15 via-teal-400/15 to-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badge & Live Animated Metrics */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 bg-[#DFF8EB] text-[#2E7D5B] text-xs font-black px-3.5 py-1.5 rounded-full border border-[#B3E3CA] shadow-2xs">
                  <ShieldCheck className="w-4 h-4 text-[#4CAF88]" />
                  <span>{Dictionary.get('heroBadge', selectedLanguage)}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-500/10 to-amber-500/10 text-orange-700 text-xs font-black px-3 py-1.5 rounded-full border border-orange-300/40 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>15,420 Active Candidates Assigned</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1F2937] tracking-tight leading-[1.15]">
                {selectedLanguage === 'UR' ? (
                  "امتحانی انتظامیہ کا جدید، محفوظ اور ذہین حل"
                ) : (
                  <>
                    Intelligent Platform for <br className="hidden sm:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-orange-600">
                      Secure Examination
                    </span> & Academic Administration
                  </>
                )}
              </h1>

              <p className="text-base text-[#4B5563] font-medium leading-relaxed max-w-2xl">
                {Dictionary.get('heroDesc', selectedLanguage)}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => scrollToSection('auth-portal')}
                  className="bg-gradient-to-r from-[#EA580C] via-orange-600 to-[#F59E0B] hover:from-[#C2410C] hover:to-[#D97706] text-white font-black px-6 py-3.5 rounded-xl shadow-xl shadow-[#EA580C]/25 text-sm flex items-center gap-2 transition-all cursor-pointer active:scale-98 hover:scale-[1.02]"
                >
                  <span>{Dictionary.get('launchPortal', selectedLanguage)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => scrollToSection('how-it-works')}
                  className="bg-[#DFF8EB] hover:bg-[#c3f2d8] text-[#064E3B] font-extrabold px-5 py-3.5 rounded-xl border border-[#A7F3D0] text-sm flex items-center gap-2 transition-all cursor-pointer hover:shadow-md"
                >
                  <Cpu className="w-4 h-4 text-[#059669]" />
                  <span>How MenteX Works</span>
                </button>

                <button
                  onClick={() => setShowTourModal(true)}
                  className="bg-[#FFF4E5] hover:bg-[#FED7AA] text-[#B45309] font-bold px-4 py-3.5 rounded-xl border border-[#FDBA74] text-sm flex items-center gap-2 transition-all cursor-pointer hover:shadow-md"
                >
                  <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                  <span>Guided Tour</span>
                </button>

                <button
                  onClick={() => setShowVideoModal(true)}
                  className="bg-white hover:bg-[#F2FFF8] text-[#1F2937] font-bold px-4 py-3.5 rounded-xl border border-[#E6EFE9] text-sm flex items-center gap-2 transition-all cursor-pointer shadow-xs hover:shadow-md"
                >
                  <Play className="w-4 h-4 text-[#059669] fill-[#059669]" />
                  <span>Watch Demo</span>
                </button>
              </div>

              {/* Lightweight 3D Academic Block Model SVG Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 text-white border border-emerald-500/30 shadow-xl relative overflow-hidden flex items-center justify-between gap-4 group">
                <div className="space-y-1 relative z-10 max-w-sm">
                  <div className="flex items-center gap-1.5 text-amber-300 text-[10px] font-black uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" /> AI Double-Blind Seating Allocation
                  </div>
                  <h4 className="text-sm font-black text-white">Spatial University Block Matrix</h4>
                  <p className="text-[11px] text-emerald-100/90 font-medium leading-tight">68 Exam Halls • 15,420 Seat Placements • 0 Conflict Rate</p>
                </div>
                {/* 3D SVG Academic Shield Graphic */}
                <div className="shrink-0 w-16 h-16 relative flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_4px_12px_rgba(52,211,153,0.5)]">
                    <path d="M50 10 L85 28 V55 C85 75 68 88 50 95 C32 88 15 75 15 55 V28 L50 10 Z" fill="url(#heroG1)" opacity="0.3" />
                    <path d="M50 15 L80 30 V52 C80 70 65 82 50 88 C35 82 20 70 20 52 V30 L50 15 Z" stroke="#34D399" strokeWidth="3" fill="none" />
                    <path d="M50 25 L72 38 L50 50 L28 38 Z" fill="#F59E0B" />
                    <path d="M38 68 L38 48 L50 60 L62 48 L62 68" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <circle cx="50" cy="60" r="3.5" fill="#34D399" />
                    <defs>
                      <linearGradient id="heroG1" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#10B981" />
                        <stop offset="100%" stopColor="#D97706" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* Professional Trust Badges */}
              <div className="pt-6 border-t border-[#E6EFE9] grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: ShieldCheck, text: 'Enterprise Ready', desc: 'ISO/IEC Compliant' },
                  { icon: LockKeyhole, text: 'Bank-Grade Security', desc: 'AES-256 Encrypted' },
                  { icon: Building2, text: 'Trusted University', desc: '50+ Campuses' },
                  { icon: Zap, text: '99.98% Availability', desc: 'Failover Ready' },
                ].map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#DFF8EB] text-[#2E7D5B] flex items-center justify-center shrink-0 shadow-2xs">
                      <badge.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#1F2937]">{badge.text}</p>
                      <p className="text-[10px] text-[#6B7280] font-medium">{badge.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Hero: AUTH PORTAL CARD */}
            <div id="auth-portal" className="lg:col-span-5 scroll-mt-24">
              
              {/* Quick Demo Credentials Bar */}
              <div className="mb-3 bg-[#1F2937] text-white p-3 rounded-2xl shadow-sm flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 text-[#DFF8EB]">
                  <Sparkles className="w-4 h-4 text-[#FBBF24]" /> 1-Click Demo Fill:
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoFill('Admin')}
                    className="px-2.5 py-1 bg-[#F59E0B] hover:bg-[#FBBF24] text-[#1F2937] text-xs font-black rounded-lg transition-all cursor-pointer"
                  >
                    Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemoFill('Teacher')}
                    className="px-2.5 py-1 bg-[#4CAF88] hover:bg-[#3d9874] text-white text-xs font-black rounded-lg transition-all cursor-pointer"
                  >
                    Teacher
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemoFill('Student')}
                    className="px-2.5 py-1 bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-black rounded-lg transition-all cursor-pointer"
                  >
                    Student
                  </button>
                </div>
              </div>

              {/* Main Auth Card */}
              <div className="bg-white rounded-3xl shadow-xl shadow-[#4CAF88]/5 border border-[#E6EFE9] p-6 sm:p-8 relative">
                
                {/* Header Switcher */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <div>
                    <h2 className="text-xl font-black text-slate-900">
                      {isFlipped ? 'Create Account' : 'Portal Sign In'}
                    </h2>
                    <p className="text-xs text-gray-500 font-medium mt-0.5">
                      {isFlipped ? 'Register for institutional credentials' : 'Access role-based examination portal'}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsFlipped(!isFlipped);
                      setSignUpError('');
                    }}
                    className="text-xs font-bold text-[#2E7D5B] bg-[#DFF8EB] hover:bg-[#c2f0d9] px-3 py-1.5 rounded-lg border border-[#B3E3CA] transition-all cursor-pointer"
                  >
                    {isFlipped ? 'Sign In Instead' : 'Sign Up'}
                  </button>
                </div>

                {!isFlipped ? (
                  /* ================= SIGN IN FORM ================= */
                  <form onSubmit={handleLogin} className="space-y-4">
                    {signUpError && (
                      <div role="alert" className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-bold">
                        {signUpError}
                      </div>
                    )}
                    
                    {/* Role Selector Tabs */}
                    <div>
                      <label className="block text-xs font-bold text-[#1F2937] mb-1.5">
                        Select Portal Persona
                      </label>
                      <div className="grid grid-cols-3 gap-1.5 bg-gray-100 p-1 rounded-xl">
                        {(['Admin', 'Teacher', 'Student'] as const).map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setSelectedRole(r)}
                            className={`py-2 text-xs font-black rounded-lg transition-all cursor-pointer ${
                              selectedRole === r
                                ? 'bg-[#4CAF88] text-white shadow-xs'
                                : 'text-[#4B5563] hover:text-[#1F2937] hover:bg-gray-200/60'
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Email Input */}
                    <div>
                      <label className="block text-xs font-bold text-[#1F2937] mb-1">
                        Institutional Email Address
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                          <Mail className="w-4 h-4" />
                        </span>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => { setEmail(e.target.value); setSignUpError(''); }}
                          placeholder={
                            selectedRole === 'Admin'
                              ? 'registrar@university.edu'
                              : selectedRole === 'Teacher'
                              ? 'ahmad@university.edu.pk'
                              : 'student@university.edu.pk'
                          }
                          className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-[#E6EFE9] rounded-xl focus:bg-white focus:ring-2 focus:ring-[#4CAF88] focus:border-[#4CAF88] outline-none transition-all font-medium text-[#1F2937]"
                        />
                      </div>
                    </div>

                    {/* Password Input */}
                    <div>
                      <label className="block text-xs font-bold text-[#1F2937] mb-1">
                        Password
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                          <Lock className="w-4 h-4" />
                        </span>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={password}
                          onChange={(e) => { setPassword(e.target.value); setSignUpError(''); }}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-10 py-2.5 text-sm bg-gray-50 border border-[#E6EFE9] rounded-xl focus:bg-white focus:ring-2 focus:ring-[#4CAF88] focus:border-[#4CAF88] outline-none transition-all font-medium text-[#1F2937]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Additional Options */}
                    <div className="flex items-center justify-between text-xs pt-1">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="rounded border-gray-300 text-[#4CAF88] focus:ring-[#4CAF88] w-4 h-4 accent-[#4CAF88]"
                        />
                        <span className="text-[#4B5563] font-medium">Keep session active</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowForgotModal(true)}
                        className="font-bold text-[#4CAF88] hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting || isGoogleSubmitting || isSuccess}
                      className="w-full bg-[#4CAF88] hover:bg-[#3d9874] text-white font-black py-3 rounded-xl transition-all shadow-md shadow-[#4CAF88]/20 flex items-center justify-center gap-2 active:scale-98 disabled:opacity-80 text-sm cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Authenticating Credentials...</span>
                        </>
                      ) : isSuccess ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-emerald-300" />
                          <span>Access Granted! Loading Portal...</span>
                        </>
                      ) : (
                        <span className="flex items-center gap-1.5">
                          Launch {selectedRole} Dashboard <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </button>

                    {/* Google Sign In Divider & Button */}
                    <div className="relative my-3 text-center">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200"></div>
                      </div>
                      <span className="relative bg-white px-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                        Or continue with
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleGoogleLogin}
                      disabled={isSubmitting || isGoogleSubmitting || isSuccess}
                      className="w-full bg-white hover:bg-gray-50 text-gray-800 font-extrabold py-2.5 px-4 border border-gray-200 rounded-xl shadow-xs hover:border-gray-300 transition-all flex items-center justify-center gap-2.5 text-xs cursor-pointer disabled:opacity-70 active:scale-98"
                    >
                      {isGoogleSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-[#4CAF88]" />
                          <span>Signing in with Google...</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                          </svg>
                          <span>Sign in with Google (Firebase)</span>
                        </>
                      )}
                    </button>

                  </form>
                ) : (
                  /* ================= SIGN UP FORM ================= */
                  <form onSubmit={handleSignUpSubmit} className="space-y-3">
                    
                    <div className="bg-[#FFF4E5] border border-[#FDBA74] text-[#B45309] text-xs p-2.5 rounded-xl flex items-center justify-between font-medium">
                      <span>Registering Role:</span>
                      <span className="font-black bg-[#FED7AA] px-2 py-0.5 rounded uppercase text-[10px]">
                        {selectedRole}
                      </span>
                    </div>

                    {signUpError && (
                      <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-bold">
                        {signUpError}
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-[#1F2937] mb-0.5">Full Name</label>
                      <input
                        type="text"
                        required
                        value={signUpName}
                        onChange={(e) => setSignUpName(e.target.value)}
                        placeholder="Dr. Muhammad Asif"
                        className="w-full px-3 py-2 text-xs bg-gray-50 border border-[#E6EFE9] rounded-xl focus:bg-white focus:ring-2 focus:ring-[#4CAF88] outline-none font-medium text-[#1F2937]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1F2937] mb-0.5">Institutional Email</label>
                      <input
                        type="email"
                        required
                        value={signUpEmail}
                        onChange={(e) => setSignUpEmail(e.target.value)}
                        placeholder={`${selectedRole.toLowerCase()}@university.edu`}
                        className="w-full px-3 py-2 text-xs bg-gray-50 border border-[#E6EFE9] rounded-xl focus:bg-white focus:ring-2 focus:ring-[#4CAF88] outline-none font-medium text-[#1F2937]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1F2937] mb-0.5">Password</label>
                      <div className="relative">
                        <input
                          type={showSignUpPassword ? 'text' : 'password'}
                          required
                          value={signUpPassword}
                          onChange={(e) => setSignUpPassword(e.target.value)}
                          placeholder="Create strong password"
                          className="w-full px-3 py-2 pr-8 text-xs bg-gray-50 border border-[#E6EFE9] rounded-xl focus:bg-white focus:ring-2 focus:ring-[#4CAF88] outline-none font-medium text-[#1F2937]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        >
                          {showSignUpPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      {signUpPassword && (
                        <div className="mt-1 flex items-center justify-between text-[10px] text-gray-500 font-medium">
                          <span>Strength: <strong>{passStrength.text}</strong></span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1F2937] mb-0.5">Confirm Password</label>
                      <input
                        type="password"
                        required
                        value={signUpConfirmPassword}
                        onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                        placeholder="Confirm password"
                        className="w-full px-3 py-2 text-xs bg-gray-50 border border-[#E6EFE9] rounded-xl focus:bg-white focus:ring-2 focus:ring-[#4CAF88] outline-none font-medium text-[#1F2937]"
                      />
                    </div>

                    <label className="flex items-start gap-2 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={agreedTerms}
                        onChange={(e) => setAgreedTerms(e.target.checked)}
                        className="rounded border-gray-300 text-[#4CAF88] focus:ring-[#4CAF88] w-4 h-4 mt-0.5 accent-[#4CAF88]"
                      />
                      <span className="text-[11px] text-[#4B5563] font-medium leading-tight">
                        I agree to university examination regulations and honor code.
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={isSubmitting || isSuccess}
                      className="w-full bg-[#4CAF88] hover:bg-[#3d9874] text-white font-black py-2.5 rounded-xl transition-all shadow-md shadow-[#4CAF88]/20 flex items-center justify-center gap-2 text-xs cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Creating Account...</span>
                        </>
                      ) : isSuccess ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Account Created! Logging in...</span>
                        </>
                      ) : (
                        <span className="flex items-center gap-1">
                          Complete Registration <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </button>

                  </form>
                )}

                {/* Footer SSL Note */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-medium">
                  <span className="flex items-center gap-1 text-[#2E7D5B] font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" /> Institutional Server
                  </span>
                  <span>AES-256 TLS 1.3</span>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
         2. LIVE EXAMINATION STATISTICS DASHBOARD
         ========================================================================= */}
      <LiveStats language={selectedLanguage} />

      {/* =========================================================================
         3. CAMPUS OVERVIEW & SMART HALL DIRECTORY
         ========================================================================= */}
      <CampusMap language={selectedLanguage} />

      {/* =========================================================================
         4. QUICK ACCESS PORTAL CARDS
         ========================================================================= */}
      <QuickAccess 
        onSelectRoleDemo={handleQuickDemoFill}
        onScrollTo={scrollToSection}
        onOpenHelpModal={() => setShowHelpModal(true)}
      />

      {/* =========================================================================
         4B. ENTERPRISE FEATURES SUITE
         ========================================================================= */}
      <FeaturesSection 
        language={selectedLanguage}
        onOpenPortal={() => scrollToSection('auth-portal')}
      />

      {/* =========================================================================
         5. HOW MENTEX WORKS (6-PHASE OPERATIONAL LIFECYCLE)
         ========================================================================= */}
      <HowExamFlowWorks />

      {/* =========================================================================
         6. SECURITY, TRUST & RELIABILITY
         ========================================================================= */}
      <TrustSecurity />

      <SystemHealth />

      <SystemAchievements />

      {/* =========================================================================
         7. QUICK HELP, ACADEMIC CALENDAR & RECENT UPDATES
         ========================================================================= */}
      <HelpCenter />

      <AcademicCalendar />

      <RecentUpdates />

      {/* =========================================================================
         14. ENTERPRISE FOOTER
         ========================================================================= */}
      <footer className="bg-[#143B2A] text-white py-12 border-t border-[#2E7D5B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-[#2E7D5B]">
            
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <MentexLogo variant="horizontal" size="md" dark />
              </div>
              <p className="text-xs text-emerald-100 font-medium leading-relaxed">
                National University Examination Management System. Automated seating matrix, invigilation duty, and QR candidate verification.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase text-[#A7F3D0] tracking-wider mb-3">System Portals</h4>
              <ul className="space-y-2 text-xs text-emerald-100 font-medium">
                <li><button onClick={() => { handleQuickDemoFill('Admin'); scrollToSection('auth-portal'); }} className="hover:text-white underline-offset-2 hover:underline transition-colors cursor-pointer">Administrator Portal</button></li>
                <li><button onClick={() => { handleQuickDemoFill('Teacher'); scrollToSection('auth-portal'); }} className="hover:text-white underline-offset-2 hover:underline transition-colors cursor-pointer">Faculty Invigilator Portal</button></li>
                <li><button onClick={() => { handleQuickDemoFill('Student'); scrollToSection('auth-portal'); }} className="hover:text-white underline-offset-2 hover:underline transition-colors cursor-pointer">Student Candidate Portal</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase text-[#A7F3D0] tracking-wider mb-3">Quick Resources</h4>
              <ul className="space-y-2 text-xs text-emerald-100 font-medium">
                <li><button onClick={() => setShowHelpModal(true)} className="hover:text-white underline-offset-2 hover:underline transition-colors cursor-pointer">System Documentation</button></li>
                <li><button onClick={() => scrollToSection('campus-map-section')} className="hover:text-white underline-offset-2 hover:underline transition-colors cursor-pointer">Smart Hall Directory</button></li>
                <li><button onClick={() => scrollToSection('academic-calendar-section')} className="hover:text-white underline-offset-2 hover:underline transition-colors cursor-pointer">Examination Calendar</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase text-[#A7F3D0] tracking-wider mb-3">Institutional Info</h4>
              <p className="text-xs text-emerald-100 leading-relaxed font-medium">
                National University of Technology (NUTECH) <br />
                Academic Session: Fall 2026 / Spring 2027 <br />
                Build: #20260723 Enterprise v4.9.2
              </p>
            </div>

          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-200 font-medium gap-4">
            <p className="text-emerald-100">{Dictionary.get('copyright', selectedLanguage)}</p>
            <div className="flex items-center gap-4">
              <span className="text-[#A7F3D0] font-bold">Version 4.9.2</span>
              <span>•</span>
              <span className="hover:text-white cursor-pointer hover:underline">Privacy Policy</span>
              <span>•</span>
              <span className="hover:text-white cursor-pointer hover:underline">Terms of Service</span>
            </div>
          </div>

        </div>
      </footer>

      {/* =========================================================================
         15. GUIDED SYSTEM TOUR MODAL
         ========================================================================= */}
      <SystemTourModal
        isOpen={showTourModal}
        onClose={() => setShowTourModal(false)}
        onSelectRole={handleQuickDemoFill}
      />

      {/* Video Demo Modal */}
      <AnimatePresence>
        {showVideoModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl max-w-xl w-full p-6 relative shadow-2xl"
            >
              <button
                onClick={() => setShowVideoModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-lg font-black text-slate-900 mb-2">MenteX Demonstration Video</h3>
              <p className="text-xs text-gray-600 mb-4 font-medium">
                An overview of automated collision-free seating allocation, invigilator duty assignments, and QR admit card scans.
              </p>
              <div className="aspect-video bg-slate-900 rounded-2xl flex flex-col items-center justify-center text-white p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-teal-600 flex items-center justify-center text-white shadow-lg">
                  <Play className="w-6 h-6 fill-white ml-1" />
                </div>
                <p className="text-xs font-bold text-teal-300">Interactive Video Walkthrough Engine</p>
                <p className="text-[10px] text-gray-400">All features are accessible directly via the Portal Launch button.</p>
              </div>
              <button
                onClick={() => setShowVideoModal(false)}
                className="mt-4 w-full bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold py-2.5 rounded-xl cursor-pointer"
              >
                Close Video Preview
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showForgotModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl relative"
            >
              <button
                onClick={() => { setShowForgotModal(false); setForgotSent(false); }}
                className="absolute top-4 right-4 text-gray-400 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h3 className="text-base font-black text-slate-900 mb-1">Reset Password</h3>
              <p className="text-xs text-gray-500 font-medium mb-4">
                Enter your registered institutional email to receive password reset link.
              </p>

              {!forgotSent ? (
                <form onSubmit={(e) => { e.preventDefault(); setForgotSent(true); }} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="email@university.edu"
                    className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-teal-600 font-medium"
                  />
                  <button
                    type="submit"
                    className="w-full bg-teal-700 text-white text-xs font-bold py-2.5 rounded-xl cursor-pointer"
                  >
                    Send Reset Link
                  </button>
                </form>
              ) : (
                <div className="text-center space-y-2">
                  <p className="text-xs font-bold text-emerald-700 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                    Password reset link sent to {forgotEmail || 'your email'}!
                  </p>
                  <button
                    onClick={() => { setShowForgotModal(false); setForgotSent(false); }}
                    className="w-full bg-teal-700 text-white text-xs font-bold py-2 rounded-xl cursor-pointer"
                  >
                    Return to Login
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
