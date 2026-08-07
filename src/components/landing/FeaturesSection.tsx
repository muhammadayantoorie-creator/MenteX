import React, { useState } from 'react';
import { 
  Grid, Calendar, Users, UserCheck, QrCode, CheckSquare, 
  FileText, Mail, Share2, BarChart3, Sparkles, ArrowRight, X,
  ShieldCheck, Check, Clock, Cpu, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from './LanguageContext';

export interface FeatureItem {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string[];
  icon: React.ElementType;
  badge: string;
  gradient: string;
  iconBg: string;
  iconColor: string;
  statsLabel: string;
  statsValue: string;
}

export const ENTERPRISE_FEATURES: FeatureItem[] = [
  {
    id: 'seat-allocation',
    title: 'Seat Allocation Engine',
    category: 'Core Optimization',
    description: 'Double-blind, anti-cheating matrix algorithm that distributes candidates across halls with zero course collisions.',
    details: [
      'Automated candidate spacing with 1-seat buffer option',
      'Multi-department alternating column layout',
      'Real-time seating matrix conflict detector',
      '1-Click export to printable room seating sheets'
    ],
    icon: Grid,
    badge: 'Algorithmic',
    gradient: 'from-[#DFF8EB] to-[#FFFDF8]',
    iconBg: 'bg-[#DFF8EB]',
    iconColor: 'text-[#2E7D5B]',
    statsLabel: 'Collision Rate',
    statsValue: '0.00%'
  },
  {
    id: 'timetable-generator',
    title: 'Timetable Scheduling',
    category: 'Academic Ops',
    description: 'Conflict-free exam schedule generator balancing course overlaps, student workloads, and hall capacities.',
    details: [
      'Morning & Evening shift automated balancing',
      'Student exam clash auto-prevention',
      'Departmental venue load distribution',
      'Real-time schedule versioning & change logs'
    ],
    icon: Calendar,
    badge: 'Automated',
    gradient: 'from-[#FEF3C7] to-[#FFFDF8]',
    iconBg: 'bg-[#FEF3C7]',
    iconColor: 'text-[#B45309]',
    statsLabel: 'Gen Speed',
    statsValue: '< 1.2s'
  },
  {
    id: 'teacher-portal',
    title: 'Teacher Duty Portal',
    category: 'Faculty Management',
    description: 'Dedicated faculty interface for invigilation rosters, duty swap requests, and live attendance submission.',
    details: [
      'Automated invigilator duty fairness score',
      'Instant SMS & email duty notifications',
      'One-tap duty exchange request workflow',
      'Digital invigilation log & incident reporting'
    ],
    icon: Users,
    badge: 'Role-Based',
    gradient: 'from-[#FFF4E5] to-[#FFFDF8]',
    iconBg: 'bg-[#FFF4E5]',
    iconColor: 'text-[#D97706]',
    statsLabel: 'Roster Fairness',
    statsValue: '100%'
  },
  {
    id: 'student-portal',
    title: 'Student Candidate Portal',
    category: 'Candidate Access',
    description: 'Personalized portal for viewing exam dates, hall assignments, seat numbers, and downloading admit cards.',
    details: [
      'Personalized examination timetable view',
      'Interactive room pathway & spatial navigator',
      'Cryptographic QR Admit Card download',
      'Real-time exam seat notification alerts'
    ],
    icon: UserCheck,
    badge: 'Self-Service',
    gradient: 'from-[#DFF8EB] to-[#FFFDF8]',
    iconBg: 'bg-[#DFF8EB]',
    iconColor: 'text-[#2E7D5B]',
    statsLabel: 'Active Users',
    statsValue: '12,850'
  },
  {
    id: 'qr-verification',
    title: 'QR Security Verification',
    category: 'Anti-Impersonation',
    description: 'Cryptographically signed QR codes on admit cards enabling instant invigilator scanning at exam room doors.',
    details: [
      'AES-256 encrypted candidate payload',
      'Offline-capable mobile scanner application',
      'Instant photo & roll number mismatch alerts',
      'Audit log timestamped at entry time'
    ],
    icon: QrCode,
    badge: 'Bank-Grade',
    gradient: 'from-[#E0F2FE] to-[#FFFDF8]',
    iconBg: 'bg-[#E0F2FE]',
    iconColor: 'text-[#0369A1]',
    statsLabel: 'Scan Time',
    statsValue: '< 300ms'
  },
  {
    id: 'attendance-tracking',
    title: 'Real-Time Attendance',
    category: 'Live Monitoring',
    description: 'Live attendance sync across all active examination halls with real-time absent/present reporting to Controller.',
    details: [
      'Invigilator 1-tap candidate roll call',
      'Live heatmaps of candidate presence',
      'Instant absent candidate flag & notification',
      'Automated attendance record export'
    ],
    icon: CheckSquare,
    badge: 'Real-Time',
    gradient: 'from-[#DCFCE7] to-[#FFFDF8]',
    iconBg: 'bg-[#DCFCE7]',
    iconColor: 'text-[#15803D]',
    statsLabel: 'Sync Lag',
    statsValue: 'Real-Time'
  },
  {
    id: 'reports-engine',
    title: 'Controller Reports Engine',
    category: 'Executive Auditing',
    description: 'Comprehensive PDF & Excel report generator for examination controllers, deans, and external auditors.',
    details: [
      'Official Controller-signed seating charts',
      'Invigilator duty completion certificates',
      'Course-wise student attendance registers',
      'Incident & disciplinary breach logs'
    ],
    icon: FileText,
    badge: 'Audit-Ready',
    gradient: 'from-[#FEF9C3] to-[#FFFDF8]',
    iconBg: 'bg-[#FEF9C3]',
    iconColor: 'text-[#B45309]',
    statsLabel: 'Formats',
    statsValue: 'PDF, CSV, XLSX'
  },
  {
    id: 'email-notifications',
    title: 'Email Notification Dispatch',
    category: 'Communication',
    description: 'Automated email dispatch for hall tickets, schedule changes, invigilation duties, and official announcements.',
    details: [
      'Custom HTML email template customizer',
      'Automated batch email queue with retry',
      'Delivery receipt & open rate telemetry',
      'Direct admit card PDF attachment'
    ],
    icon: Mail,
    badge: 'Automated',
    gradient: 'from-[#D1FAE5] to-[#FFFDF8]',
    iconBg: 'bg-[#D1FAE5]',
    iconColor: 'text-[#047857]',
    statsLabel: 'Delivery SLA',
    statsValue: '99.9%'
  },
  {
    id: 'whatsapp-sharing',
    title: 'WhatsApp Schedule Sharing',
    category: 'Instant Messaging',
    description: 'One-click WhatsApp integration to broadcast exam timetables and seat tickets directly to student groups.',
    details: [
      'Formatted timetable message cards',
      'Direct link to mobile-friendly admit pass',
      'Departmental broadcast channel dispatch',
      'Zero app installation required for students'
    ],
    icon: Share2,
    badge: 'Instant Sync',
    gradient: 'from-[#DCFCE7] to-[#FFFDF8]',
    iconBg: 'bg-[#DCFCE7]',
    iconColor: 'text-[#16A34A]',
    statsLabel: 'Open Rate',
    statsValue: '98.4%'
  },
  {
    id: 'advanced-analytics',
    title: 'Analytics & Insights',
    category: 'Business Intelligence',
    description: 'Interactive analytics dashboard visualizing hall utilization density, peak check-in times, and faculty workload.',
    details: [
      'Hall seating efficiency & capacity graphs',
      'Shift-wise candidate density heatmaps',
      'Faculty invigilation hour analytics',
      'Historical exam cycle comparisons'
    ],
    icon: BarChart3,
    badge: 'BI Metrics',
    gradient: 'from-[#E0F2FE] to-[#FFFDF8]',
    iconBg: 'bg-[#E0F2FE]',
    iconColor: 'text-[#0284C7]',
    statsLabel: 'Data Range',
    statsValue: 'Multi-Session'
  }
];

interface FeaturesSectionProps {
  language?: Language;
  onOpenPortal?: () => void;
}

export default function FeaturesSection({ language = 'EN', onOpenPortal }: FeaturesSectionProps) {
  const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(null);
  const [activeTab, setActiveTab] = useState<'All' | 'Core Ops' | 'Communication' | 'Analytics'>('All');

  const filteredFeatures = ENTERPRISE_FEATURES.filter(f => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Core Ops') return ['Core Optimization', 'Academic Ops', 'Faculty Management', 'Candidate Access'].includes(f.category);
    if (activeTab === 'Communication') return ['Communication', 'Instant Messaging'].includes(f.category);
    if (activeTab === 'Analytics') return ['Anti-Impersonation', 'Live Monitoring', 'Executive Auditing', 'Business Intelligence'].includes(f.category);
    return true;
  });

  return (
    <section id="features" className="py-20 bg-[#FFFDF8] border-b border-[#E6EFE9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#DFF8EB] text-[#2E7D5B] text-xs font-black px-3.5 py-1.5 rounded-full border border-[#B3E3CA] uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#4CAF88]" />
            <span>Enterprise Suite</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1F2937] tracking-tight leading-tight">
            Comprehensive Examination Management Ecosystem
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] font-medium mt-2 leading-relaxed">
            Engineered specifically for university controllers, faculty invigilators, and students to deliver 100% collision-free, secure, and transparent examination cycles.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {(['All', 'Core Ops', 'Communication', 'Analytics'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#4CAF88] text-white shadow-sm shadow-[#4CAF88]/20'
                    : 'bg-white text-[#4B5563] border border-[#E6EFE9] hover:bg-[#F2FFF8] hover:text-[#1F2937]'
                }`}
              >
                {tab === 'All' ? 'All 10 Modules' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeatures.map((feature, idx) => {
            const IconComp = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                onClick={() => setSelectedFeature(feature)}
                className="bg-white p-6 rounded-3xl border border-[#E6EFE9] shadow-xs hover:shadow-xl hover:shadow-[#4CAF88]/10 hover:border-[#4CAF88]/50 hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Badge & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl ${feature.iconBg} ${feature.iconColor} flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-[#FFFDF8] text-[#2E7D5B] border border-[#B3E3CA] px-2.5 py-1 rounded-full shadow-2xs">
                      {feature.badge}
                    </span>
                  </div>

                  <span className="text-[11px] font-extrabold text-[#B45309] uppercase tracking-wider block mb-1">
                    {feature.category}
                  </span>

                  <h3 className="text-lg font-black text-[#1F2937] group-hover:text-[#4CAF88] transition-colors leading-snug">
                    {feature.title}
                  </h3>

                  <p className="text-xs text-[#4B5563] font-medium leading-relaxed mt-2 line-clamp-3">
                    {feature.description}
                  </p>
                </div>

                {/* Card Footer Metric */}
                <div className="pt-4 mt-5 border-t border-[#E6EFE9] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#6B7280] uppercase font-bold block">{feature.statsLabel}</span>
                    <span className="text-xs font-black text-[#1F2937]">{feature.statsValue}</span>
                  </div>

                  <span className="text-xs font-bold text-[#4CAF88] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Feature Detail Modal */}
      <AnimatePresence>
        {selectedFeature && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white text-[#1F2937] rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-[#E6EFE9]"
            >
              <button
                onClick={() => setSelectedFeature(null)}
                className="absolute top-5 right-5 text-gray-400 hover:text-[#1F2937] p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-2xl ${selectedFeature.iconBg} ${selectedFeature.iconColor} flex items-center justify-center font-bold`}>
                  <selectedFeature.icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-[#B45309] tracking-wider bg-[#FFF4E5] px-2.5 py-0.5 rounded-full border border-[#FDBA74]">
                    {selectedFeature.category}
                  </span>
                  <h3 className="text-xl font-black text-[#1F2937] leading-tight mt-1">
                    {selectedFeature.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-[#4B5563] font-medium leading-relaxed mb-4">
                {selectedFeature.description}
              </p>

              <div className="bg-[#FFFDF8] p-4 rounded-2xl border border-[#E6EFE9] space-y-2.5 mb-6">
                <h4 className="text-xs font-black text-[#1F2937] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#2E7D5B]" /> Core Capabilities
                </h4>
                {selectedFeature.details.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-medium text-[#4B5563]">
                    <Check className="w-4 h-4 text-[#4CAF88] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setSelectedFeature(null);
                    if (onOpenPortal) onOpenPortal();
                  }}
                  className="flex-1 bg-[#4CAF88] hover:bg-[#3d9874] text-white text-xs font-bold py-3 rounded-xl transition-all shadow-md shadow-[#4CAF88]/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore in Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setSelectedFeature(null)}
                  className="px-5 bg-gray-100 hover:bg-gray-200 text-[#1F2937] text-xs font-bold py-3 rounded-xl transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
