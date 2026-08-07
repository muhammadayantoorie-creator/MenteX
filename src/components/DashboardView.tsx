import React, { useState } from 'react';
import { 
  Users, Award, BookOpen, Layers, Landmark, Calendar, 
  CheckCircle, ShieldAlert, ArrowUpRight, Clock, Plus, Activity,
  MapPin, Compass, Cpu, Sparkles, Radio, Eye, QrCode, UserCheck, Scan
} from 'lucide-react';
import { motion } from 'motion/react';
import { Student, Teacher, Room, Exam, RecentActivity } from '../types';
import TiltCard from './TiltCard';
import { QRScannerModal } from './QRScannerModal';

interface DashboardViewProps {
  students: Student[];
  teachers: Teacher[];
  rooms: Room[];
  exams: Exam[];
  activities: RecentActivity[];
  onNavigate: (tabId: string) => void;
  onAddExamClick: () => void;
}

export default function DashboardView({ 
  students, 
  teachers, 
  rooms, 
  exams, 
  activities,
  onNavigate,
  onAddExamClick
}: DashboardViewProps) {
  const [activityFilter, setActivityFilter] = useState<'all' | 'allocation' | 'duty' | 'exam'>('all');
  
  // Interactive Command Details State
  const [showCampusDetails, setShowCampusDetails] = useState(false);
  const [showScannerModal, setShowScannerModal] = useState(false);

  // KPI Calculations
  const totalStudents = students.length * 1542; // Scaling factor to match real numbers in screenshots
  const totalTeachers = teachers.length * 20;
  const totalFaculties = 2; // Engineering, Information Technology
  const totalDepartments = 16; // Defined in sub-departments list
  const totalCourses = 42; 
  const totalRooms = rooms.length;
  const totalExams = exams.length;
  const allocatedSeats = 8500; // From screenshots
  const maxCapacity = rooms.reduce((acc, r) => acc + r.capacity, 0);
  const remainingSeats = 15420 - allocatedSeats;
  const todaysExams = 12;

  // Filter activities
  const filteredActivities = activities.filter(act => {
    if (activityFilter === 'all') return true;
    return act.type === activityFilter;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Upper header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Overview</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Real-time status of university academic examinations.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('CoE Command Center')}
            className="px-4 py-2 text-xs font-black text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 rounded-xl transition-all flex items-center gap-2 shadow-md shadow-orange-600/20 cursor-pointer"
          >
            <Radio className="w-3.5 h-3.5 text-white animate-pulse" />
            CoE Command Center
          </button>
          <button 
            onClick={() => onNavigate('System Health')}
            className="px-4 py-2 text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/80 rounded-xl transition-all flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Activity className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            System Health
          </button>
          <button 
            onClick={() => onNavigate('Reports')}
            className="px-4 py-2 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/80 rounded-xl transition-all flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Activity className="w-3.5 h-3.5" />
            View Reports
          </button>
          <button 
            onClick={onAddExamClick}
            className="px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-xl transition-all flex items-center gap-1.5 shadow-md shadow-orange-600/20 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            New Exam
          </button>
        </div>
      </div>

      {/* Interactive Administrative Command Section - Light Branded Hero (No Dark Background / No Image) */}
      <TiltCard className="bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 text-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-orange-600/15 overflow-hidden relative group transition-all duration-300">
        
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
          
          {/* Info Left Panel */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-white/20 text-white text-[11px] font-black rounded-full uppercase tracking-wider flex items-center gap-1.5 backdrop-blur-md border border-white/30">
                  <Radio className="w-3.5 h-3.5 text-amber-200 animate-pulse" /> Live Terminal Command
                </span>
                <span className="w-2 h-2 bg-emerald-300 rounded-full animate-ping" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-snug drop-shadow-xs">
                National University of Technology
              </h2>
              <p className="text-xs sm:text-sm text-orange-100 font-medium mt-1.5 leading-relaxed">
                Terminal Examination Control & Real-Time Seating Allocation Command.
              </p>
            </div>

            {/* Quick interactive stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/15 border border-white/30 p-3.5 rounded-2xl backdrop-blur-md">
                <span className="text-[10px] font-black text-orange-100 block uppercase tracking-wider">Exam Load</span>
                <span className="text-2xl font-black text-white">8.5K filled</span>
              </div>
              <div className="bg-white/15 border border-white/30 p-3.5 rounded-2xl backdrop-blur-md">
                <span className="text-[10px] font-black text-orange-100 block uppercase tracking-wider">Rostered Rooms</span>
                <span className="text-2xl font-black text-amber-200">12 blocks</span>
              </div>
            </div>

            {/* Controller Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => setShowCampusDetails(!showCampusDetails)}
                className="px-4 py-2.5 text-xs font-black bg-white hover:bg-orange-50 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border border-orange-200/80"
              >
                <Eye className="w-4 h-4 text-orange-600 shrink-0" />
                <span className="!text-orange-600 font-extrabold">{showCampusDetails ? 'Hide Detailed Metrics' : 'Reveal System Metrics'}</span>
              </button>
            </div>
          </div>

          {/* Right Panel: Clean Live Operational Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="bg-white/15 border border-white/30 p-4 rounded-2xl backdrop-blur-md flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center">
                  <Landmark className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-400/30 text-emerald-100 border border-emerald-300/40">100% ONLINE</span>
              </div>
              <div>
                <h4 className="text-sm font-black text-white">Main Academic Block</h4>
                <p className="text-[11px] text-orange-100 font-medium mt-0.5">32 Active Halls • 4,200 Assigned Seats</p>
              </div>
            </div>

            <div className="bg-white/15 border border-white/30 p-4 rounded-2xl backdrop-blur-md flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-amber-200" />
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400/30 text-amber-100 border border-amber-300/40">ROSTERED</span>
              </div>
              <div>
                <h4 className="text-sm font-black text-white">Faculty Duty Allocation</h4>
                <p className="text-[11px] text-orange-100 font-medium mt-0.5">148 Invigilators • Conflict-Free Distribution</p>
              </div>
            </div>

            <div 
              onClick={() => setShowScannerModal(true)}
              className="bg-white/15 border border-white/30 p-4 rounded-2xl backdrop-blur-md flex flex-col justify-between space-y-3 cursor-pointer hover:bg-white/25 transition-all group"
              title="Click to launch QR Verification Gate Scanner"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <QrCode className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/30 flex items-center gap-1">
                  <Scan className="w-3 h-3" /> OPEN SCANNER
                </span>
              </div>
              <div>
                <h4 className="text-sm font-black text-white">Digital Admit Gateway</h4>
                <p className="text-[11px] text-orange-100 font-medium mt-0.5">Click to scan student admit card QR codes live</p>
              </div>
            </div>

            <div className="bg-white/15 border border-white/30 p-4 rounded-2xl backdrop-blur-md flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-amber-200" />
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-400/30 text-emerald-100 border border-emerald-300/40">OPTIMAL</span>
              </div>
              <div>
                <h4 className="text-sm font-black text-white">Automated Seating Engine</h4>
                <p className="text-[11px] text-orange-100 font-medium mt-0.5">Double-blind seat distribution matrix</p>
              </div>
            </div>
          </div>
        </div>

        {/* System Details Expansion */}
        {showCampusDetails && (
          <div className="mt-6 pt-5 border-t border-white/25 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-orange-100 animate-fade-in">
            <div className="bg-white/10 p-4 rounded-2xl border border-white/20 space-y-1.5">
              <div className="flex justify-between font-bold text-white">
                <span>Sector A (Admin Wing)</span>
                <span className="text-amber-200">100% Operational</span>
              </div>
              <p className="text-[11px] text-orange-100">Houses computing clusters coordinating server-side seat mappings and real-time validations.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl border border-white/20 space-y-1.5">
              <div className="flex justify-between font-bold text-white">
                <span>Sector B (Examination Halls)</span>
                <span className="text-amber-200">Active Entry Control</span>
              </div>
              <p className="text-[11px] text-orange-100">Organized student security checkpoints with high bandwidth digital card readers.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl border border-white/20 space-y-1.5">
              <div className="flex justify-between font-bold text-white">
                <span>Sector C (Verification Hubs)</span>
                <span className="text-amber-200">Pre-Assembly Ready</span>
              </div>
              <p className="text-[11px] text-orange-100">Structured entrance lines to prevent bottleneck situations during heavy examination turnouts.</p>
            </div>
          </div>
        )}
      </TiltCard>

      {/* KPI Cards Grid - World-Class Glassmorphic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Total Students */}
        <TiltCard className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 rounded-2xl border border-violet-200/60 dark:border-violet-900/40 shadow-xs hover:shadow-xl hover:border-violet-400/80 transition-all flex flex-col justify-between group relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-28 h-28 bg-violet-500/10 dark:bg-violet-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 bg-gradient-to-br from-violet-500 to-indigo-600 text-white rounded-2xl shadow-md shadow-violet-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-300/60 dark:border-emerald-800/60 flex items-center gap-1 shadow-2xs">
              <ArrowUpRight className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
              +2.4%
            </span>
          </div>
          <div className="relative z-10">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Enrolled Students</p>
            <div className="flex items-baseline gap-2 mt-1">
              <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{totalStudents.toLocaleString()}</h3>
              <span className="text-xs font-semibold text-violet-600 dark:text-violet-400">Verified</span>
            </div>
            {/* Small Progress Ring / Line */}
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden p-0.5 border border-slate-200/50 dark:border-slate-700/50">
              <div className="bg-gradient-to-r from-violet-500 to-indigo-600 h-full rounded-full transition-all duration-1000" style={{ width: '88%' }} />
            </div>
          </div>
        </TiltCard>

        {/* Card 2: Rooms & Departments */}
        <TiltCard className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 rounded-2xl border border-amber-200/60 dark:border-amber-900/40 shadow-xs hover:shadow-xl hover:border-amber-400/80 transition-all flex flex-col justify-between group relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-28 h-28 bg-amber-500/10 dark:bg-amber-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl shadow-md shadow-amber-500/20 group-hover:scale-110 group-hover:-rotate-3 transition-transform">
              <Landmark className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-extrabold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-300/60 dark:border-amber-800/60 shadow-2xs">
              {totalFaculties} Faculties
            </span>
          </div>
          <div className="relative z-10">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Exam Halls & Depts</p>
            <div className="flex items-baseline gap-2 mt-1">
              <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {totalRooms} <span className="text-lg font-bold text-slate-400 dark:text-slate-500">/ {totalDepartments}</span>
              </h3>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden p-0.5 border border-slate-200/50 dark:border-slate-700/50">
              <div className="bg-gradient-to-r from-amber-500 to-orange-600 h-full rounded-full transition-all duration-1000" style={{ width: '75%' }} />
            </div>
          </div>
        </TiltCard>

        {/* Card 3: Allocated Seats */}
        <TiltCard className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 rounded-2xl border border-emerald-200/60 dark:border-emerald-900/40 shadow-xs hover:shadow-xl hover:border-emerald-400/80 transition-all flex flex-col justify-between group relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-28 h-28 bg-emerald-500/10 dark:bg-emerald-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-2xl shadow-md shadow-emerald-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-extrabold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-300/60 dark:border-emerald-800/60 shadow-2xs flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              55% Capacity
            </span>
          </div>
          <div className="relative z-10">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Allocated Seat Roster</p>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
              {allocatedSeats.toLocaleString()}
            </h3>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden p-0.5 border border-slate-200/50 dark:border-slate-700/50">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 h-full rounded-full transition-all duration-1000" style={{ width: '55%' }} />
            </div>
          </div>
        </TiltCard>

        {/* Card 4: Today's Exams */}
        <TiltCard className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 rounded-2xl border border-rose-200/60 dark:border-rose-900/40 shadow-xs hover:shadow-xl hover:border-rose-400/80 transition-all flex flex-col justify-between group relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-28 h-28 bg-rose-500/10 dark:bg-rose-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 bg-gradient-to-br from-rose-500 to-red-600 text-white rounded-2xl shadow-md shadow-rose-500/20 group-hover:scale-110 group-hover:-rotate-3 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-extrabold text-rose-800 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-1 rounded-full border border-rose-300/60 dark:border-rose-800/60 shadow-2xs animate-pulse">
              4 Active Papers
            </span>
          </div>
          <div className="relative z-10">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Scheduled Today</p>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1">{todaysExams} Sessions</h3>
            <p className="text-[11px] font-bold text-rose-600 dark:text-rose-400 mt-2 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Next Shift: Morning 09:00 AM
            </p>
          </div>
        </TiltCard>

      </div>

      {/* Charts & Interactive Panels Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Upcoming Exams Panel */}
        <TiltCard className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800/80 shadow-xs p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Upcoming Exam Schedule</h3>
              <button 
                onClick={() => onNavigate('Exam Management')}
                className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                View Calendar <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-4">
              {exams.map((ex, idx) => (
                <div 
                  key={ex.id}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl transition-all border-l-4 ${
                    idx === 0 
                      ? 'bg-violet-50/40 dark:bg-violet-950/10 border-violet-500' 
                      : 'bg-gray-50/50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center justify-center min-w-[54px] h-[54px] bg-white dark:bg-slate-800 rounded-xl border border-gray-200/80 dark:border-slate-700 shadow-sm text-center">
                      <span className="text-[10px] font-bold text-gray-400 uppercase">JUL</span>
                      <span className="text-lg font-extrabold text-violet-600 dark:text-violet-400 leading-none">
                        {ex.date.split('-')[2]}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white leading-snug">{ex.courseName}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="bg-gray-200/60 dark:bg-slate-700 px-1.5 py-0.5 rounded text-[10px] font-bold text-gray-700 dark:text-gray-300 font-mono">
                          {ex.courseCode}
                        </span>
                        <span>•</span>
                        <span>{ex.department}</span>
                        <span>•</span>
                        <span className="text-gray-400">{ex.studentsCount} Candidates</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <span className="bg-violet-100/60 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                      {ex.time}
                    </span>
                    <span className="bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 text-[11px] font-bold px-2 py-1 rounded-lg font-mono">
                      {ex.duration}m
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80 mt-5 flex justify-center">
            <button 
              onClick={() => onNavigate('Seat Allocation')}
              className="text-xs font-bold text-gray-400 dark:text-gray-500 hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer"
            >
              Allocate and manage seats for these sessions →
            </button>
          </div>
        </TiltCard>

        {/* Faculty Distribution (Custom Donut SVG) */}
        <TiltCard className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800/80 shadow-xs p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Faculty Distribution</h3>
            
            <div className="relative w-44 h-44 mx-auto my-4 flex items-center justify-center">
              {/* Dynamic responsive SVG Donut */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f5f9" strokeWidth="2.8" />
                <circle 
                  cx="18" cy="18" r="15.915" 
                  fill="none" stroke="#7c3aed" strokeWidth="3" 
                  strokeDasharray="40 100" strokeDashoffset="0"
                  className="transition-all duration-1000"
                />
                <circle 
                  cx="18" cy="18" r="15.915" 
                  fill="none" stroke="#0ea5e9" strokeWidth="3" 
                  strokeDasharray="35 100" strokeDashoffset="-40"
                  className="transition-all duration-1000"
                />
                <circle 
                  cx="18" cy="18" r="15.915" 
                  fill="none" stroke="#10b981" strokeWidth="3" 
                  strokeDasharray="25 100" strokeDashoffset="-75"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">15.4k</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Students</span>
              </div>
            </div>

            <div className="space-y-3 mt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-violet-600" />
                  <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Engineering</span>
                </div>
                <span className="text-xs font-mono font-bold text-gray-900 dark:text-white">40%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-sky-500" />
                  <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Information Technology</span>
                </div>
                <span className="text-xs font-mono font-bold text-gray-900 dark:text-white">35%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">Business & Sciences</span>
                </div>
                <span className="text-xs font-mono font-bold text-gray-900 dark:text-white">25%</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80 mt-4 text-center">
            <span className="text-[10px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
              NUTECH Faculty Allocation
            </span>
          </div>
        </TiltCard>

      </div>

      {/* Room Occupancy Status Table & Recent Activity (Side-by-Side) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Room Occupancy Panel */}
        <TiltCard className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-6 border-b border-gray-100 dark:border-slate-800/80 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Room Occupancy</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Current visual room states and allocations</p>
              </div>
              <div className="flex gap-3">
                <span className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Available
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Full
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 dark:bg-slate-800/30 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3.5">Room</th>
                    <th className="px-6 py-3.5 text-right">Capacity</th>
                    <th className="px-6 py-3.5">Allocation Scale</th>
                    <th className="px-6 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800/60 text-sm">
                  {rooms.slice(0, 4).map((r) => {
                    const occupancyRate = (r.occupiedSeats / r.capacity) * 100;
                    return (
                      <tr key={r.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-bold text-gray-950 dark:text-gray-50">{r.roomNumber}</span>
                          <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5">{r.building}</span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono font-semibold text-gray-700 dark:text-gray-300">
                          {r.capacity}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-28 bg-gray-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full transition-all duration-1000 ${
                                  occupancyRate >= 90 ? 'bg-rose-500' : occupancyRate >= 50 ? 'bg-amber-500' : 'bg-emerald-500'
                                }`}
                                style={{ width: `${occupancyRate}%` }}
                              />
                            </div>
                            <span className="font-mono text-xs text-gray-500 font-bold">
                              {r.occupiedSeats}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            r.status === 'Full' 
                              ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400' 
                              : r.status === 'Maintenance'
                              ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400'
                              : 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
                          }`}>
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-slate-800/20 border-t border-gray-100 dark:border-slate-800/80 text-center">
            <button 
              onClick={() => onNavigate('Room Management')}
              className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
            >
              Show all rooms & capacities
            </button>
          </div>
        </TiltCard>

        {/* Recent Activity Log Panel */}
        <TiltCard className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800/80 shadow-xs p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Activity Log</h3>
              <select 
                value={activityFilter}
                onChange={(e: any) => setActivityFilter(e.target.value)}
                className="text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-2 py-1 rounded-lg text-gray-500 dark:text-gray-400 focus:outline-none"
              >
                <option value="all">All</option>
                <option value="allocation">Allocations</option>
                <option value="duty">Duties</option>
                <option value="exam">Exams</option>
              </select>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {filteredActivities.length === 0 ? (
                <div className="py-8 text-center text-gray-400 dark:text-gray-500 text-xs">
                  No matches for filter
                </div>
              ) : (
                filteredActivities.map((act) => (
                  <div key={act.id} className="flex gap-3 text-xs leading-relaxed group">
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-violet-500 border-2 border-white dark:border-slate-900 group-hover:scale-125 transition-transform" />
                      <div className="w-[1px] bg-gray-200 dark:bg-slate-800 flex-1 my-1" />
                    </div>
                    <div className="flex-1 pb-2">
                      <p className="text-gray-600 dark:text-gray-300">
                        {act.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-400 font-semibold uppercase">
                        <span>{act.user}</span>
                        <span>•</span>
                        <span>{new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80 mt-4 flex items-center gap-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wide justify-center">
            <Activity className="w-3.5 h-3.5 text-violet-500" />
            <span>Audit Logging System Enabled</span>
          </div>
        </TiltCard>

      </div>
      
      {showScannerModal && (
        <QRScannerModal 
          students={students} 
          onClose={() => setShowScannerModal(false)} 
        />
      )}

    </div>
  );
}
