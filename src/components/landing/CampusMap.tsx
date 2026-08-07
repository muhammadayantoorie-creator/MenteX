import React, { useState } from 'react';
import { 
  Building2, MapPin, CheckCircle2, ShieldAlert, Navigation, 
  ArrowRight, Clock, Search, ExternalLink, Info, X, Users, Landmark, 
  Radio, Layers, CheckSquare, Sparkles, Footprints, Shield, Compass, DoorOpen,
  Check, Filter, User, HelpCircle, Laptop, Microscope, Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from './LanguageContext';

export interface FloorDetail {
  floorNumber: string;
  floorTitle: string;
  isExamFloor: boolean;
  usageDescription: string;
  totalRooms: number;
  roomsList: string[];
  capacity: number;
  allocatedStudents: number;
  availableSeats: number;
  assignedTeachers: number;
  currentExamsCount: number;
  morningShiftExams: number;
  eveningShiftExams: number;
}

export const ACADEMIC_BLOCK_FLOORS: FloorDetail[] = [
  {
    floorNumber: 'Ground Floor',
    floorTitle: 'Administrative & Main Reception Foyer',
    isExamFloor: false,
    usageDescription: 'Main Student Helpdesk, Hall Ticket Desk, Security Gate, Central Reception (Not used for written exams).',
    totalRooms: 4,
    roomsList: ['Reception-G1', 'Information Desk-G2', 'Security Post-G3', 'Student Lounge-G4'],
    capacity: 0,
    allocatedStudents: 0,
    availableSeats: 0,
    assignedTeachers: 4,
    currentExamsCount: 0,
    morningShiftExams: 0,
    eveningShiftExams: 0,
  },
  {
    floorNumber: 'First Floor',
    floorTitle: 'Faculty Offices & Dean Directorate Area',
    isExamFloor: false,
    usageDescription: 'Faculty Cabins, Dean Office, Meeting Rooms, Exam Distribution Desk (Not used for written exams).',
    totalRooms: 8,
    roomsList: ['Faculty-101', 'Faculty-102', 'Dean-Office', 'Conference-104', 'Staff-105'],
    capacity: 0,
    allocatedStudents: 0,
    availableSeats: 0,
    assignedTeachers: 12,
    currentExamsCount: 0,
    morningShiftExams: 0,
    eveningShiftExams: 0,
  },
  {
    floorNumber: 'Second Floor',
    floorTitle: 'Main Examination Center — Zone A',
    isExamFloor: true,
    usageDescription: 'Primary Examination Halls for CS & SE Departments with high-density seating.',
    totalRooms: 10,
    roomsList: ['Hall A-201', 'Hall A-202', 'Hall A-203', 'Room A-204', 'Room A-205', 'Room A-206', 'Room A-207', 'Room A-208', 'Room A-209', 'Room A-210'],
    capacity: 500,
    allocatedStudents: 420,
    availableSeats: 80,
    assignedTeachers: 12,
    currentExamsCount: 4,
    morningShiftExams: 2,
    eveningShiftExams: 2,
  },
  {
    floorNumber: 'Third Floor',
    floorTitle: 'Examination Center — Zone B',
    isExamFloor: true,
    usageDescription: 'Electrical & Mechanical Engineering written exam halls with anti-cheating separation.',
    totalRooms: 10,
    roomsList: ['Hall B-301', 'Hall B-302', 'Hall B-303', 'Room B-304', 'Room B-305', 'Room B-306', 'Room B-307', 'Room B-308', 'Room B-309', 'Room B-310'],
    capacity: 500,
    allocatedStudents: 440,
    availableSeats: 60,
    assignedTeachers: 12,
    currentExamsCount: 4,
    morningShiftExams: 2,
    eveningShiftExams: 2,
  },
  {
    floorNumber: 'Fourth Floor',
    floorTitle: 'Examination Center — Zone C',
    isExamFloor: true,
    usageDescription: 'Management Sciences & Humanities examination halls.',
    totalRooms: 10,
    roomsList: ['Hall C-401', 'Hall C-402', 'Hall C-403', 'Room C-404', 'Room C-405', 'Room C-406', 'Room C-407', 'Room C-408', 'Room C-409', 'Room C-410'],
    capacity: 500,
    allocatedStudents: 410,
    availableSeats: 90,
    assignedTeachers: 10,
    currentExamsCount: 3,
    morningShiftExams: 2,
    eveningShiftExams: 1,
  },
  {
    floorNumber: 'Fifth Floor',
    floorTitle: 'Examination Center — Zone D',
    isExamFloor: true,
    usageDescription: 'Postgraduate & Research Scholar written examination halls.',
    totalRooms: 8,
    roomsList: ['Hall D-501', 'Hall D-502', 'Room D-503', 'Room D-504', 'Room D-505', 'Room D-506', 'Room D-507', 'Room D-508'],
    capacity: 400,
    allocatedStudents: 320,
    availableSeats: 80,
    assignedTeachers: 8,
    currentExamsCount: 3,
    morningShiftExams: 2,
    eveningShiftExams: 1,
  },
  {
    floorNumber: 'Sixth Floor',
    floorTitle: 'Examination Center — Zone E (Executive Auditorium)',
    isExamFloor: true,
    usageDescription: 'Large-scale competitive & entrance examination halls.',
    totalRooms: 6,
    roomsList: ['Auditorium E-601', 'Hall E-602', 'Hall E-603', 'Room E-604', 'Room E-605', 'Room E-606'],
    capacity: 450,
    allocatedStudents: 380,
    availableSeats: 70,
    assignedTeachers: 10,
    currentExamsCount: 4,
    morningShiftExams: 2,
    eveningShiftExams: 2,
  },
];

interface RoomSearchResult {
  studentName: string;
  rollNumber: string;
  courseCode: string;
  teacherName: string;
  building: string;
  floor: string;
  roomNumber: string;
  seatNumber: string;
  examShift: string;
  examTime: string;
  pathwaySteps: string[];
}

const SEARCH_DATABASE: Record<string, RoomSearchResult> = {
  'CS-2024-001': {
    studentName: 'Alexander Wright',
    rollNumber: 'CS-2024-001',
    courseCode: 'CS-301 Algorithms',
    teacherName: 'Dr. Sarah Connor',
    building: 'Academic Block (Official Examination Center)',
    floor: '4th Floor',
    roomNumber: 'Room A-404',
    seatNumber: 'Seat 27',
    examShift: 'Morning Shift',
    examTime: '09:00 AM - 12:00 PM',
    pathwaySteps: [
      'Main Entrance Gate A',
      'Ground Floor Main Reception Foyer',
      'Central Staircase A / Elevator A-1',
      'Ascend to 4th Floor',
      'Turn Right at Corridor to Room A-404',
      'Proceed to Row 3 ➔ Seat 27',
    ],
  },
  'EE-2024-045': {
    studentName: 'Evelyn Reed',
    rollNumber: 'EE-2024-045',
    courseCode: 'EE-201 Signals & Systems',
    teacherName: 'Prof. Michael Faraday',
    building: 'Academic Block (Official Examination Center)',
    floor: '3rd Floor',
    roomNumber: 'Hall B-301',
    seatNumber: 'Seat 14',
    examShift: 'Morning Shift',
    examTime: '09:00 AM - 12:00 PM',
    pathwaySteps: [
      'Main Entrance Gate A',
      'Ground Floor Main Reception Foyer',
      'Staircase B / Elevator A-2',
      'Ascend to 3rd Floor',
      'Enter Hall B-301 (Main Door)',
      'Proceed to Row 2 ➔ Seat 14',
    ],
  },
  'ME-2024-089': {
    studentName: 'Michael Chen',
    rollNumber: 'ME-2024-089',
    courseCode: 'ME-402 Thermodynamics',
    teacherName: 'Dr. James Watt',
    building: 'Academic Block (Official Examination Center)',
    floor: '2nd Floor',
    roomNumber: 'Hall A-202',
    seatNumber: 'Seat 42',
    examShift: 'Evening Shift',
    examTime: '02:00 PM - 05:00 PM',
    pathwaySteps: [
      'Main Entrance Gate A',
      'Ground Floor Reception',
      'Elevator A-1',
      'Ascend to 2nd Floor',
      'Proceed to Hall A-202',
      'Proceed to Row 5 ➔ Seat 42',
    ],
  },
};

interface CampusMapProps {
  language: Language;
}

export default function CampusMap({ language }: CampusMapProps) {
  // Selected Floor State for Interactive Modal
  const [selectedFloor, setSelectedFloor] = useState<FloorDetail | null>(null);

  // Search Query for Room Finder
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<RoomSearchResult | null>(SEARCH_DATABASE['CS-2024-001']);
  const [searchError, setSearchError] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toUpperCase();
    if (!query) {
      setSearchResult(SEARCH_DATABASE['CS-2024-001']);
      setSearchError(false);
      return;
    }

    const matchedKey = Object.keys(SEARCH_DATABASE).find(
      (key) =>
        key.toUpperCase().includes(query) ||
        SEARCH_DATABASE[key].studentName.toUpperCase().includes(query) ||
        SEARCH_DATABASE[key].teacherName.toUpperCase().includes(query) ||
        SEARCH_DATABASE[key].roomNumber.toUpperCase().includes(query) ||
        SEARCH_DATABASE[key].courseCode.toUpperCase().includes(query)
    );

    if (matchedKey) {
      setSearchResult(SEARCH_DATABASE[matchedKey]);
      setSearchError(false);
    } else {
      setSearchResult(null);
      setSearchError(true);
    }
  };

  return (
    <section id="campus-map-section" className="py-16 bg-[#FFFDF8] dark:bg-slate-900 border-b border-[#E6EFE9] dark:border-slate-800 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#DFF8EB] text-[#2E7D5B] text-xs font-black px-4 py-1.5 rounded-full border border-[#B3E3CA] uppercase tracking-wider">
            <Landmark className="w-4 h-4 text-[#2E7D5B]" />
            <span>🏛 University Campus Overview</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-[#1F2937] dark:text-white tracking-tight">
            NUTECH Main Campus & Examination Center
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-gray-300 font-medium leading-relaxed">
            Single Main Campus featuring 4 specialized blocks with the <strong>Academic Block</strong> serving as the official written examination facility.
          </p>
        </div>

        {/* Live Examination Status KPI Bar */}
        <div className="p-5 bg-[#143B2A] text-white rounded-3xl border border-[#2E7D5B] shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2E7D5B] pb-3">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-2 bg-[#064E3B] text-[#A7F3D0] font-bold px-3 py-1 rounded-full border border-[#34D399] text-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-ping" />
                🟢 System Online — Real-Time Monitor
              </span>
              <span className="text-xs text-white font-mono font-bold">Written Exam Building: Academic Block</span>
            </div>
            <span className="text-[11px] text-emerald-100 font-mono font-semibold">Attendance Progress: 92.4% Checked In</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-9 gap-2 text-xs font-mono">
            {[
              { label: 'Today Exams', val: '18 Sessions', color: 'text-amber-300' },
              { label: 'Rooms Occupied', val: '44 Rooms', color: 'text-white' },
              { label: 'Rooms Available', val: '8 Rooms', color: 'text-amber-200' },
              { label: 'Students In', val: '1,970 Candidates', color: 'text-[#A7F3D0]' },
              { label: 'Students Remaining', val: '80 Pending', color: 'text-rose-200' },
              { label: 'Teachers Present', val: '54 Faculty', color: 'text-teal-100' },
              { label: 'Morning Shift', val: '10 Exams', color: 'text-amber-300' },
              { label: 'Evening Shift', val: '8 Exams', color: 'text-teal-100' },
              { label: 'QR Verification', val: 'ACTIVE', color: 'text-[#A7F3D0] font-black' },
            ].map((st, i) => (
              <div key={i} className="p-2.5 bg-[#1E4D38] rounded-2xl border border-[#34D399]/40 text-center shadow-xs">
                <span className="text-[9px] text-emerald-100 font-bold block truncate uppercase mb-0.5">{st.label}</span>
                <span className={`font-black text-xs ${st.color}`}>{st.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Statistics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-9 gap-3">
          {[
            { label: 'Campus', val: '1 Main', sub: 'Single Facility' },
            { label: 'Buildings', val: '4 Blocks', sub: 'Spatial Campus' },
            { label: 'Academic Floors', val: '6 Floors', sub: 'G, 1st - 6th' },
            { label: 'Exam Floors', val: '5 Floors', sub: '2nd to 6th Floor' },
            { label: 'Active Exam Rooms', val: '44 Rooms', sub: 'In Academic Block' },
            { label: 'Total Seat Capacity', val: '2,350 Seats', sub: 'Academic Block' },
            { label: "Today's Exams", val: '18 Exams', sub: 'Written Papers' },
            { label: 'Morning Shift', val: '10 Exams', sub: '09:00 - 12:00' },
            { label: 'Evening Shift', val: '8 Exams', sub: '14:00 - 17:00' },
          ].map((qs, i) => (
            <div key={i} className="p-3.5 bg-white dark:bg-slate-850 rounded-2xl border border-gray-200/80 dark:border-slate-800 text-center space-y-1 shadow-xs">
              <span className="text-[9px] text-gray-500 font-bold uppercase block truncate">{qs.label}</span>
              <p className="text-base font-black text-slate-900 dark:text-white tracking-tight">{qs.val}</p>
              <span className="text-[9px] font-mono text-gray-400 block truncate">{qs.sub}</span>
            </div>
          ))}
        </div>

        {/* Smart Campus Map Visualization */}
        <div className="bg-[#143B2A] rounded-3xl p-6 sm:p-8 border border-[#2E7D5B] shadow-2xl space-y-6 text-white relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#2E7D5B] pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase font-bold text-[#A7F3D0] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" /> Connected Campus Spatial Pathways Map
              </span>
              <h3 className="text-lg font-extrabold text-white tracking-tight">University Campus Architectural Pathway</h3>
            </div>
            <span className="text-[11px] text-white font-mono bg-[#064E3B] px-3 py-1 rounded-full border border-[#34D399]">
              Administrative Block ➔ Academic Block (Exam Center) ➔ Khalid Block ➔ Laboratory Block
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10 py-4">
            {/* Administrative Block */}
            <div className="p-5 bg-[#1E4D38] rounded-2xl border border-[#34D399]/40 space-y-3 shadow-xs">
              <div className="flex justify-between items-center">
                <span className="text-2xl">🏢</span>
                <span className="text-[10px] font-mono bg-[#064E3B] text-[#A7F3D0] px-2 py-0.5 rounded border border-[#34D399] font-bold">🟢 Operational</span>
              </div>
              <h4 className="font-extrabold text-sm text-white">Administrative Block</h4>
              <p className="text-[11px] text-emerald-100 font-medium leading-snug">Controller of Examinations, Registrar, Finance & IT Support.</p>
            </div>

            {/* Academic Block - Highlighted with Enterprise Fresh Mint Border */}
            <div className="p-5 bg-[#1E4D38] rounded-2xl border-2 border-[#34D399] shadow-xl shadow-[#34D399]/20 space-y-3 relative ring-2 ring-[#34D399]/40">
              <div className="absolute -top-3 left-4 bg-[#34D399] text-[#064E3B] font-black text-[9px] uppercase px-2.5 py-0.5 rounded-full font-mono tracking-wider shadow-md">
                Official Examination Center
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-2xl">📚</span>
                <span className="text-[10px] font-mono bg-[#A7F3D0] text-[#064E3B] px-2 py-0.5 rounded border border-emerald-300 font-black">🟢 Active (Exams)</span>
              </div>
              <h4 className="font-extrabold text-sm text-white">Academic Block</h4>
              <p className="text-[11px] text-emerald-100 font-medium leading-snug">Official Written Examination Facility (2nd to 6th Floors).</p>
            </div>

            {/* Khalid Block */}
            <div className="p-5 bg-[#1E4D38] rounded-2xl border border-[#34D399]/40 space-y-3 shadow-xs">
              <div className="flex justify-between items-center">
                <span className="text-2xl">🏛️</span>
                <span className="text-[10px] font-mono bg-[#064E3B] text-[#A7F3D0] px-2 py-0.5 rounded border border-[#34D399] font-bold">🟢 Operational</span>
              </div>
              <h4 className="font-extrabold text-sm text-white">Khalid Block</h4>
              <p className="text-[11px] text-emerald-100 font-medium leading-snug">Academic support, faculty offices, seminars (No written exams).</p>
            </div>

            {/* Laboratory Block */}
            <div className="p-[#143B2A] bg-[#1E4D38] rounded-2xl border border-[#34D399]/40 space-y-3 p-5 shadow-xs">
              <div className="flex justify-between items-center">
                <span className="text-2xl">⚙️</span>
                <span className="text-[10px] font-mono bg-[#064E3B] text-[#A7F3D0] px-2 py-0.5 rounded border border-[#34D399] font-bold">🟢 Operational</span>
              </div>
              <h4 className="font-extrabold text-sm text-white">Laboratory Block (Engineering Labs)</h4>
              <p className="text-[11px] text-emerald-100 font-medium leading-snug">Engineering practical labs: CS/AI, Electrical, Mechanical, Robotics & Civil CAD stations.</p>
            </div>
          </div>
        </div>

        {/* 4 Major Campus Building Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Four Major Campus Block Specifications
            </h3>
            <span className="text-xs text-gray-500 font-medium">Single Main Campus Layout</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. ACADEMIC BLOCK - HIGHLIGHTED AS OFFICIAL EXAMINATION CENTER */}
            <div className="p-6 bg-white dark:bg-slate-850 rounded-3xl border-2 border-[#4CAF88] shadow-xl relative flex flex-col justify-between space-y-4">
              <div className="absolute top-4 right-4 bg-[#DFF8EB] text-[#2E7D5B] font-extrabold text-[10px] uppercase px-3 py-1 rounded-full border border-[#B3E3CA]">
                Official Examination Center
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">📚</span>
                  <div>
                    <span className="text-[10px] font-mono font-extrabold text-[#2E7D5B] uppercase">BLK-01 • 6 Floors</span>
                    <h4 className="font-black text-lg text-slate-900 dark:text-white tracking-tight">Academic Block</h4>
                  </div>
                </div>

                <p className="text-xs text-gray-700 dark:text-gray-300 font-medium leading-relaxed bg-[#DFF8EB]/40 dark:bg-slate-800 p-3 rounded-2xl border border-[#B3E3CA]/60 dark:border-slate-700">
                  "The Academic Block is the official examination center where all university written examinations are conducted."
                </p>

                {/* Floor Breakdown Notice */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between items-center p-2 bg-emerald-50 dark:bg-slate-800 rounded-xl font-bold border border-emerald-200/60 dark:border-slate-700">
                    <span className="text-emerald-800 dark:text-emerald-300">🟢 Examination Floors (5 Floors):</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-mono">2nd, 3rd, 4th, 5th, & 6th Floors</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-500 font-mono">
                    <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800">
                      <strong>Ground Floor:</strong> Reception & Admin (No Exams)
                    </div>
                    <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800">
                      <strong>First Floor:</strong> Faculty Offices (No Exams)
                    </div>
                  </div>
                </div>

                {/* Statistics Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-3 gap-2 text-xs pt-1">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Exam Rooms</span>
                    <strong className="font-extrabold text-slate-900 dark:text-white">44 Active</strong>
                  </div>

                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Seat Capacity</span>
                    <strong className="font-extrabold text-slate-900 dark:text-white">2,350 Seats</strong>
                  </div>

                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Today Exams</span>
                    <strong className="font-extrabold text-blue-600">18 Papers</strong>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Status: 🟢 Active (Written Exams)
                </span>
                <span className="text-[10px] text-gray-400 font-mono">1,970 Candidates Allocated</span>
              </div>
            </div>

            {/* 2. KHALID BLOCK */}
            <div className="p-6 bg-white dark:bg-slate-850 rounded-3xl border border-gray-200/80 dark:border-slate-800 shadow-md flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🏢</span>
                  <div>
                    <span className="text-[10px] font-mono font-extrabold text-gray-400 uppercase">BLK-02 • Academic Support</span>
                    <h4 className="font-black text-lg text-slate-900 dark:text-white tracking-tight">Khalid Block</h4>
                  </div>
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                  Academic support building used for faculty offices, department administration, and seminar rooms.
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Faculty Offices</span>
                    <strong className="font-extrabold text-slate-900 dark:text-white">28 Cabins</strong>
                  </div>

                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Meeting Rooms</span>
                    <strong className="font-extrabold text-slate-900 dark:text-white">4 Seminars</strong>
                  </div>

                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Dept Offices</span>
                    <strong className="font-extrabold text-slate-900 dark:text-white">5 Depts</strong>
                  </div>

                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Written Exams</span>
                    <strong className="font-extrabold text-slate-400">Not Conducted Here</strong>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Status: 🟢 Operational
                </span>
                <span className="text-[10px] text-gray-400 font-mono">Academic Support Zone</span>
              </div>
            </div>

            {/* 3. LABORATORY BLOCK - ENGINEERING LABS */}
            <div className="p-6 bg-white dark:bg-slate-850 rounded-3xl border border-gray-200/80 dark:border-slate-800 shadow-md flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">⚙️</span>
                  <div>
                    <span className="text-[10px] font-mono font-extrabold text-[#059669] uppercase">BLK-03 • Engineering Practical Labs</span>
                    <h4 className="font-black text-lg text-slate-900 dark:text-white tracking-tight">Laboratory Block (Engineering)</h4>
                  </div>
                </div>

                <p className="text-xs text-gray-700 dark:text-gray-300 font-medium leading-relaxed bg-[#ECFDF5] dark:bg-slate-800 p-3 rounded-2xl border border-[#A7F3D0]/60 dark:border-slate-700">
                  Houses high-spec engineering labs equipped with CAD stations, circuit test benches, robotics rigs, and computing clusters for practical engineering examinations.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-500 font-bold uppercase block">CS & AI Workstations</span>
                    <strong className="font-extrabold text-slate-900 dark:text-white">6 Labs (300 PC)</strong>
                  </div>

                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-500 font-bold uppercase block">Electrical Hardware</span>
                    <strong className="font-extrabold text-slate-900 dark:text-white">4 Benches (100 Stn)</strong>
                  </div>

                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-500 font-bold uppercase block">Mechanical & Robotics</span>
                    <strong className="font-extrabold text-slate-900 dark:text-white">4 CAD Rigs (80 Stn)</strong>
                  </div>

                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-500 font-bold uppercase block">Civil & Materials</span>
                    <strong className="font-extrabold text-[#059669]">2 Test Labs (40 Stn)</strong>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-[#059669] font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Status: 🟢 Operational (Practical Exams Only)
                </span>
                <span className="text-[10px] text-gray-500 font-mono font-semibold">520 Total Workstations</span>
              </div>
            </div>

            {/* 4. ADMINISTRATIVE BLOCK */}
            <div className="p-6 bg-white dark:bg-slate-850 rounded-3xl border border-gray-200/80 dark:border-slate-800 shadow-md flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🏢</span>
                  <div>
                    <span className="text-[10px] font-mono font-extrabold text-gray-400 uppercase">BLK-04 • University Administration</span>
                    <h4 className="font-black text-lg text-slate-900 dark:text-white tracking-tight">Administrative Block</h4>
                  </div>
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
                  Controller of Examinations Office, Registrar Office, Student Affairs, Finance Office, IT Department & Security.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Exam Controller</span>
                    <span className="font-extrabold text-slate-900 dark:text-white text-[11px]">Room 101</span>
                  </div>

                  <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Registrar</span>
                    <span className="font-extrabold text-slate-900 dark:text-white text-[11px]">Room 104</span>
                  </div>

                  <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Student Affairs</span>
                    <span className="font-extrabold text-slate-900 dark:text-white text-[11px]">Room 202</span>
                  </div>

                  <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Finance Office</span>
                    <span className="font-extrabold text-slate-900 dark:text-white text-[11px]">Room 108</span>
                  </div>

                  <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">IT & Security</span>
                    <span className="font-extrabold text-slate-900 dark:text-white text-[11px]">Room 208</span>
                  </div>

                  <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[9px] text-gray-400 font-bold uppercase block">Help Desk</span>
                    <span className="font-extrabold text-slate-900 dark:text-white text-[11px]">Foyer Desk</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Status: 🟢 Operational
                </span>
                <span className="text-[10px] text-gray-400 font-mono">Central Administrative Hub</span>
              </div>
            </div>

          </div>
        </div>

        {/* ACADEMIC BLOCK FLOOR DIRECTORY & INTERACTIVE NAVIGATION */}
        <div className="p-6 bg-white dark:bg-slate-850 rounded-3xl border border-gray-200/80 dark:border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-slate-800 pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Academic Block Floor Directory
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                6-Floor Examination Directory Navigator
              </h3>
            </div>
            <span className="text-xs text-gray-500 font-medium">Click any floor row to open detailed room breakdown</span>
          </div>

          <div className="space-y-3">
            {ACADEMIC_BLOCK_FLOORS.map((floor, idx) => (
              <motion.div
                key={floor.floorNumber}
                whileHover={{ scale: 1.01 }}
                onClick={() => setSelectedFloor(floor)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                  floor.isExamFloor
                    ? 'bg-blue-50/40 dark:bg-slate-900/80 border-blue-200/80 dark:border-slate-700 hover:border-blue-500 shadow-xs'
                    : 'bg-slate-50/80 dark:bg-slate-900/40 border-gray-200 dark:border-slate-800 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-xs shrink-0 ${
                    floor.isExamFloor ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}>
                    {idx === 0 ? 'G' : `${idx}`}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-black text-sm text-slate-900 dark:text-white">{floor.floorNumber}</h4>
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase ${
                        floor.isExamFloor
                          ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                          : 'bg-gray-200 dark:bg-slate-800 text-gray-600 dark:text-gray-400'
                      }`}>
                        {floor.isExamFloor ? '🟢 Written Exam Halls' : '⚪ Administrative / Offices'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-300 font-medium mt-0.5">{floor.floorTitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 text-xs">
                  {floor.isExamFloor ? (
                    <div className="flex items-center gap-3 text-right font-mono">
                      <div>
                        <span className="text-[10px] text-gray-400 block">EXAM ROOMS</span>
                        <strong className="text-slate-900 dark:text-white">{floor.totalRooms} Rooms</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block">SEATS</span>
                        <strong className="text-blue-600">{floor.capacity} Seats</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block">ALLOCATED</span>
                        <strong className="text-emerald-600">{floor.allocatedStudents} Students</strong>
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs text-gray-400 font-mono italic">Not Used for Written Exams</span>
                  )}

                  <div className="p-2 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ROOM FINDER SEARCH ENGINE */}
        <div className="p-6 bg-white dark:bg-slate-850 rounded-3xl border border-gray-200/80 dark:border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 dark:text-white text-base">Student & Teacher Exam Room Finder</h3>
                <p className="text-xs text-gray-500">Search by Student Roll Number, Registration Number, Teacher Name, Room, or Course Code</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Enter Roll No (e.g., CS-2024-001), Teacher, Room (e.g., Room A-404), or Course..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-xs text-slate-900 dark:text-white outline-hidden"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs transition-all cursor-pointer shadow-md"
            >
              Find Room & Seat
            </button>
          </form>

          {searchError ? (
            <div className="p-4 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-2xl text-rose-800 dark:text-rose-200 text-xs font-bold flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
              <span>No matching allocation found for search query. Try searching for "CS-2024-001", "EE-2024-045", or "Room A-404".</span>
            </div>
          ) : searchResult ? (
            <div className="p-5 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 dark:border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 font-bold uppercase">{searchResult.courseCode}</span>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{searchResult.studentName} ({searchResult.rollNumber})</h4>
                  <p className="text-xs text-gray-500">Invigilator: {searchResult.teacherName}</p>
                </div>

                <div className="text-right font-mono text-xs">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 rounded-full font-bold">
                    {searchResult.examShift} ({searchResult.examTime})
                  </span>
                </div>
              </div>

              {/* Room Location Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
                  <span className="text-[10px] text-gray-400 font-bold uppercase block">Building</span>
                  <strong className="text-slate-900 dark:text-white font-bold">{searchResult.building}</strong>
                </div>

                <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
                  <span className="text-[10px] text-gray-400 font-bold uppercase block">Floor</span>
                  <strong className="text-blue-600 font-bold">{searchResult.floor}</strong>
                </div>

                <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
                  <span className="text-[10px] text-gray-400 font-bold uppercase block">Room Number</span>
                  <strong className="text-slate-900 dark:text-white font-bold">{searchResult.roomNumber}</strong>
                </div>

                <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
                  <span className="text-[10px] text-gray-400 font-bold uppercase block">Allocated Seat</span>
                  <strong className="text-emerald-600 font-bold">{searchResult.seatNumber}</strong>
                </div>
              </div>

              {/* Sequential Walking Pathway Directions */}
              <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 space-y-2">
                <span className="text-[10px] font-mono text-gray-400 font-bold uppercase flex items-center gap-1">
                  <Footprints className="w-3.5 h-3.5 text-blue-600" /> Sequential Walking Instructions Pathway
                </span>

                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  {searchResult.pathwaySteps.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-900 rounded-lg text-slate-800 dark:text-slate-200 font-bold">
                        {idx + 1}. {step}
                      </span>
                      {idx < searchResult.pathwaySteps.length - 1 && (
                        <span className="text-gray-400 font-bold">➔</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>

      </div>

      {/* DETAILED FLOOR BREAKDOWN POPUP MODAL */}
      <AnimatePresence>
        {selectedFloor && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[88vh] text-xs"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 p-6 text-white flex justify-between items-center shrink-0">
                <div>
                  <span className="text-[10px] font-mono text-blue-300 uppercase font-extrabold">Academic Block Examination Directory</span>
                  <h3 className="text-lg font-black tracking-tight">{selectedFloor.floorNumber} — {selectedFloor.floorTitle}</h3>
                </div>
                <button
                  onClick={() => setSelectedFloor(null)}
                  className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-5">
                <p className="text-xs text-gray-700 dark:text-gray-300 font-medium leading-relaxed bg-blue-50/50 dark:bg-slate-800 p-3.5 rounded-2xl border border-blue-100 dark:border-slate-700">
                  {selectedFloor.usageDescription}
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Total Rooms</span>
                    <p className="font-black text-slate-900 dark:text-white text-sm mt-0.5">{selectedFloor.totalRooms} Rooms</p>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Room Capacity</span>
                    <p className="font-black text-blue-600 text-sm mt-0.5">{selectedFloor.capacity} Seats</p>
                  </div>

                  <div className="p-3 bg-emerald-50/60 dark:bg-slate-800 rounded-2xl border border-emerald-200/60 dark:border-slate-700">
                    <span className="text-[10px] text-emerald-800 font-bold uppercase">Allocated Candidates</span>
                    <p className="font-black text-emerald-700 dark:text-emerald-400 text-sm mt-0.5">{selectedFloor.allocatedStudents} Students</p>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Assigned Invigilators</span>
                    <p className="font-black text-slate-900 dark:text-white text-sm mt-0.5">{selectedFloor.assignedTeachers} Teachers</p>
                  </div>
                </div>

                {/* Rooms List Pill Array */}
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">Floor Room Directory List</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedFloor.roomsList.map((rm) => (
                      <span key={rm} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-mono font-bold text-xs text-slate-800 dark:text-slate-200">
                        {rm}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Shift Distribution */}
                {selectedFloor.isExamFloor && (
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-2">
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs">Shift Examination Distribution</h4>
                    <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                      <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 flex justify-between">
                        <span>🌅 Morning Shift:</span>
                        <span className="text-amber-600">{selectedFloor.morningShiftExams} Exams</span>
                      </div>
                      <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 flex justify-between">
                        <span>🌆 Evening Shift:</span>
                        <span className="text-blue-600">{selectedFloor.eveningShiftExams} Exams</span>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setSelectedFloor(null)}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl shadow-md transition-all text-xs cursor-pointer"
                >
                  Close Detailed Floor View
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
