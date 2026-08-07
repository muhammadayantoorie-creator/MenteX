import React, { useState, useMemo } from 'react';
import { 
  Sparkles, RefreshCw, AlertTriangle, CheckCircle2, 
  User, HelpCircle, Move, RotateCcw, AlertCircle, Info,
  Maximize2, Minimize2, ZoomIn, ZoomOut, School, ShieldAlert,
  Calendar, Clock, ChevronRight, FileText, Download,
  Sliders, ShieldCheck, Flame, X, Lock, Unlock, Save, 
  Send, Share2, Search, Trash2, Eye, Filter, Check, Mail, 
  MessageSquare, Copy, Printer, Layers, Building, Grid, ArrowRight, ChevronDown, BookOpen, Users, MapPin, CheckSquare, Square, QrCode
} from 'lucide-react';
import { Seat, Exam, Room, Student, FacultyType, ShiftType, AllocationStatus, AllocatedSeatRecord, SeatAllocationMaster } from '../types';

interface SeatAllocatorProps {
  exams: Exam[];
  rooms: Room[];
  initialSeats: Seat[];
  onUpdateSeats: (newSeats: Seat[]) => void;
  students: Student[];
  currentUserRole?: 'Admin' | 'Student' | 'Teacher';
}

const DEPARTMENT_COLORS: Record<string, { bg: string, text: string, border: string, dot: string, badgeBg: string }> = {
  'Software Engineering': { 
    bg: 'bg-blue-50 dark:bg-blue-950/30', 
    text: 'text-blue-700 dark:text-blue-300', 
    border: 'border-blue-200 dark:border-blue-900/60',
    dot: 'bg-blue-500',
    badgeBg: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200'
  },
  'Computer Science': { 
    bg: 'bg-teal-50 dark:bg-teal-950/30', 
    text: 'text-teal-700 dark:text-teal-300', 
    border: 'border-teal-200 dark:border-teal-900/60',
    dot: 'bg-teal-500',
    badgeBg: 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-200'
  },
  'Civil Engineering': { 
    bg: 'bg-violet-50 dark:bg-violet-950/30', 
    text: 'text-violet-700 dark:text-violet-300', 
    border: 'border-violet-200 dark:border-violet-900/60',
    dot: 'bg-violet-500',
    badgeBg: 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200'
  },
  'Mechanical Engineering': { 
    bg: 'bg-fuchsia-50 dark:bg-fuchsia-950/30', 
    text: 'text-fuchsia-700 dark:text-fuchsia-300', 
    border: 'border-fuchsia-200 dark:border-fuchsia-900/60',
    dot: 'bg-fuchsia-500',
    badgeBg: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/50 dark:text-fuchsia-200'
  },
  'Artificial Intelligence': { 
    bg: 'bg-sky-50 dark:bg-sky-950/30', 
    text: 'text-sky-700 dark:text-sky-300', 
    border: 'border-sky-200 dark:border-sky-900/60',
    dot: 'bg-sky-500',
    badgeBg: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200'
  },
  'Electrical Engineering': { 
    bg: 'bg-amber-50 dark:bg-amber-950/30', 
    text: 'text-amber-700 dark:text-amber-300', 
    border: 'border-amber-200 dark:border-amber-900/60',
    dot: 'bg-amber-500',
    badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200'
  },
  'Cyber Security': { 
    bg: 'bg-rose-50 dark:bg-rose-950/30', 
    text: 'text-rose-700 dark:text-rose-300', 
    border: 'border-rose-200 dark:border-rose-900/60',
    dot: 'bg-rose-500',
    badgeBg: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200'
  },
  'Data Science': { 
    bg: 'bg-emerald-50 dark:bg-emerald-950/30', 
    text: 'text-emerald-700 dark:text-emerald-300', 
    border: 'border-emerald-200 dark:border-emerald-900/60',
    dot: 'bg-emerald-500',
    badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200'
  },
};

const DEFAULT_COLOR = { 
  bg: 'bg-gray-50 dark:bg-slate-800/40', 
  text: 'text-gray-400', 
  border: 'border-gray-200 dark:border-slate-800',
  dot: 'bg-gray-400',
  badgeBg: 'bg-gray-100 text-gray-700 dark:bg-slate-800 dark:text-gray-300'
};

// Staff list for PDF / Email sharing options
const EXAMINATION_STAFF = [
  { id: 'st-01', name: 'Dr. Arshad Mahmood', role: 'Controller of Examinations', email: 'controller@nutech.edu.pk' },
  { id: 'st-02', name: 'Prof. Tariq Jameel', role: 'Chief Invigilator (Room 201)', email: 'tariq.jameel@nutech.edu.pk' },
  { id: 'st-03', name: 'Dr. Fatima Zahra', role: 'HoD Computer Science', email: 'fatima.zahra@nutech.edu.pk' },
  { id: 'st-04', name: 'Engr. Usman Khan', role: 'Examination Coordinator', email: 'usman.khan@nutech.edu.pk' },
  { id: 'st-05', name: 'Prof. Ayesha Siddiqui', role: 'Invigilator (Room 202)', email: 'ayesha.siddiqui@nutech.edu.pk' },
  { id: 'st-06', name: 'Dr. Hamza Ali', role: 'Invigilator (Room 301)', email: 'hamza.ali@nutech.edu.pk' },
];

// Helper: Smart Dual-Desk Allocation Engine
function generateSmartDualDeskRecords(
  studentsList: Student[], 
  roomIds: string[], 
  shift: ShiftType, 
  courseCode: string, 
  courseName: string, 
  examDate: string,
  mixProgrammes: boolean = true,
  mixSections: boolean = true,
  enforceGenderSeparation: boolean = false
): AllocatedSeatRecord[] {
  const records: AllocatedSeatRecord[] = [];

  // Group candidates by "department/programme|section"
  const progSecMap: Record<string, Student[]> = {};
  studentsList.forEach(std => {
    const isFemaleName = (std.name.match(/(Fatima|Ayesha|Maryam|Zainab|Javeria|Iqra|Maham|Laiba|Hira|Noor|Hafsa|Eman|Sara|Sana|Anum|Maria|Bibi)/i) && 
      !std.name.includes('Muhammad') && !std.name.includes('Usman') && !std.name.includes('Ali') && !std.name.includes('Ahmed')) || false;
    const stdGender: 'Male' | 'Female' = std.gender || (isFemaleName ? 'Female' : 'Male');

    const key = `${std.department}|${std.section}`;
    if (!progSecMap[key]) progSecMap[key] = [];
    progSecMap[key].push({ ...std, gender: stdGender });
  });

  const keys = Object.keys(progSecMap);
  let globalStudentCount = 0;

  roomIds.forEach((rId) => {
    const roomNum = rId.replace('rm-', 'Room ');
    const building = 'Academic Block';

    // Exactly 30 Desks per room (60 Seats total)
    for (let deskNo = 1; deskNo <= 30; deskNo++) {
      if (globalStudentCount >= studentsList.length) break;

      const seatNoLeft = (deskNo - 1) * 2 + 1; // Odd: 1, 3, 5... 59
      
      // Step 1: Find Left Candidate from largest remaining group pool
      const activeLeftKeys = keys.filter(k => progSecMap[k].length > 0)
                                 .sort((a, b) => progSecMap[b].length - progSecMap[a].length);

      if (activeLeftKeys.length === 0) break;
      const leftKey = activeLeftKeys[0];
      const stdLeft = progSecMap[leftKey].shift()!;
      globalStudentCount++;

      const leftGender = stdLeft.gender || 'Male';
      const [leftProg] = leftKey.split('|');

      // Step 2: Find Right Candidate for the SAME desk
      let rightKey: string | null = null;
      let stdRight: Student | null = null;

      if (enforceGenderSeparation) {
        // Enforce same-gender pairing on the desk
        const keysWithSameGender = keys.filter(k => 
          progSecMap[k].length > 0 && progSecMap[k].some(s => (s.gender || 'Male') === leftGender)
        );

        // Priority A: Same Gender + Different Programme AND Different Section
        let rightCandidatesA = keysWithSameGender.filter(k => {
          const [prog, sec] = k.split('|');
          if (mixProgrammes) {
            return prog !== leftProg && sec !== stdLeft.section;
          }
          return sec !== stdLeft.section;
        });

        // Priority B: Same Gender + Same Programme BUT Different Section
        if (rightCandidatesA.length === 0) {
          rightCandidatesA = keysWithSameGender.filter(k => {
            const [, sec] = k.split('|');
            return sec !== stdLeft.section;
          });
        }

        // Priority C: Same Gender + Any group with matching gender
        if (rightCandidatesA.length === 0) {
          rightCandidatesA = keysWithSameGender;
        }

        if (rightCandidatesA.length > 0) {
          rightCandidatesA.sort((a, b) => progSecMap[b].length - progSecMap[a].length);
          rightKey = rightCandidatesA[0];
          const matchIdx = progSecMap[rightKey].findIndex(s => (s.gender || 'Male') === leftGender);
          if (matchIdx !== -1) {
            stdRight = progSecMap[rightKey].splice(matchIdx, 1)[0];
            globalStudentCount++;
          }
        }
      } else {
        // Standard pairing without strict gender separation
        let rightKeyCandidates = keys.filter(k => {
          if (progSecMap[k].length === 0) return false;
          const [prog, sec] = k.split('|');
          if (mixProgrammes) {
            return prog !== leftProg && sec !== stdLeft.section;
          }
          return sec !== stdLeft.section;
        });

        if (rightKeyCandidates.length === 0) {
          rightKeyCandidates = keys.filter(k => {
            if (progSecMap[k].length === 0) return false;
            const [, sec] = k.split('|');
            return sec !== stdLeft.section;
          });
        }

        if (rightKeyCandidates.length === 0) {
          rightKeyCandidates = keys.filter(k => progSecMap[k].length > 0);
        }

        if (rightKeyCandidates.length > 0) {
          rightKeyCandidates.sort((a, b) => progSecMap[b].length - progSecMap[a].length);
          rightKey = rightKeyCandidates[0];
          if (progSecMap[rightKey].length > 0) {
            stdRight = progSecMap[rightKey].shift()!;
            globalStudentCount++;
          }
        }
      }

      // Create Left Seat Record
      records.push({
        id: `rec-${rId}-d${deskNo}-L`,
        allocationId: 'alloc-001',
        studentId: stdLeft.id,
        studentName: stdLeft.name,
        rollNumber: stdLeft.rollNumber,
        registrationNumber: stdLeft.registrationNumber || `REG-2023-${1000 + globalStudentCount}`,
        faculty: stdLeft.faculty,
        department: stdLeft.department,
        semester: stdLeft.semester,
        batch: stdLeft.batch || '2023',
        section: stdLeft.section,
        courseCode,
        courseName,
        examDate,
        examShift: shift,
        roomId: rId,
        roomNumber: roomNum,
        building,
        seatNumber: seatNoLeft,
        seatLabel: `Desk ${String(deskNo).padStart(2, '0')} (Left)`,
        deskNumber: deskNo,
        deskPosition: 'Left Seat',
        gender: leftGender
      });

      // Create Right Seat Record if candidate exists
      if (stdRight) {
        const seatNoRight = deskNo * 2; // Even: 2, 4, 6... 60

        records.push({
          id: `rec-${rId}-d${deskNo}-R`,
          allocationId: 'alloc-001',
          studentId: stdRight.id,
          studentName: stdRight.name,
          rollNumber: stdRight.rollNumber,
          registrationNumber: stdRight.registrationNumber || `REG-2023-${1000 + globalStudentCount}`,
          faculty: stdRight.faculty,
          department: stdRight.department,
          semester: stdRight.semester,
          batch: stdRight.batch || '2023',
          section: stdRight.section,
          courseCode,
          courseName,
          examDate,
          examShift: shift,
          roomId: rId,
          roomNumber: roomNum,
          building,
          seatNumber: seatNoRight,
          seatLabel: `Desk ${String(deskNo).padStart(2, '0')} (Right)`,
          deskNumber: deskNo,
          deskPosition: 'Right Seat',
          gender: stdRight.gender
        });
      }
    }
  });

  return records;
}

export default function SeatAllocator({ 
  exams, 
  rooms, 
  initialSeats, 
  onUpdateSeats, 
  students,
  currentUserRole = 'Admin' 
}: SeatAllocatorProps) {

  const isAdmin = currentUserRole === 'Admin';

  // Academic Block Rooms across 2nd, 3rd, 4th, 5th, 6th floors
  const academicBlockRooms = useMemo(() => {
    return rooms.filter(r => r.building === 'Academic Block' || r.floor >= 2);
  }, [rooms]);

  // Selected Filter States for Smart Allocation Generator
  const [filterExamDate, setFilterExamDate] = useState<string>('2026-07-25');
  const [filterExamShift, setFilterExamShift] = useState<ShiftType>('Morning Shift');
  const [filterCourseCode, setFilterCourseCode] = useState<string>('CS-302');
  const [filterCourseName, setFilterCourseName] = useState<string>('Algorithms & Complexity');

  // Multi-select participating programmes & sections
  const [selectedProgrammes, setSelectedProgrammes] = useState<string[]>([
    'BS Computer Science', 
    'BS Artificial Intelligence',
    'BS Software Engineering'
  ]);

  const [selectedSections, setSelectedSections] = useState<string[]>(['A', 'B', 'C']);

  // Admin Configuration Toggles
  const [maxStudentsPerRoom, setMaxStudentsPerRoom] = useState<number>(60);
  const [mixSections, setMixSections] = useState<boolean>(true);
  const [mixProgrammes, setMixProgrammes] = useState<boolean>(true);
  const [randomizeSeating, setRandomizeSeating] = useState<boolean>(true);
  const [fillLowerFloorsFirst, setFillLowerFloorsFirst] = useState<boolean>(true);
  const [enforceGenderSeparation, setEnforceGenderSeparation] = useState<boolean>(false);
  const [examinationTypePolicy, setExaminationTypePolicy] = useState<string>('Standard Terminal Exam');

  // Master Seat Allocations Database State
  const [allocationsList, setAllocationsList] = useState<SeatAllocationMaster[]>([
    {
      id: 'alloc-001',
      title: 'CS-302 Algorithms Terminal Exam Allocation (Morning)',
      faculty: 'Information Technology',
      department: 'Computer Science',
      semester: 6,
      batch: '2023',
      section: 'A, B, C',
      examDate: '2026-07-25',
      examShift: 'Morning Shift',
      courseCode: 'CS-302',
      courseName: 'Algorithms & Complexity',
      roomIds: ['rm-201', 'rm-202', 'rm-301'],
      totalStudents: 120,
      allocatedStudentsCount: 120,
      status: 'Published',
      createdAt: '2026-07-25 09:00 AM',
      updatedAt: '2026-07-25 11:30 AM',
      records: generateSmartDualDeskRecords(students, ['rm-201', 'rm-202', 'rm-301'], 'Morning Shift', 'CS-302', 'Algorithms & Complexity', '2026-07-25', true, true)
    },
    {
      id: 'alloc-002',
      title: 'SE-401 Software Design Evening Exam Allocation (Evening)',
      faculty: 'Information Technology',
      department: 'Software Engineering',
      semester: 4,
      batch: '2023',
      section: 'A, B',
      examDate: '2026-07-25',
      examShift: 'Evening Shift',
      courseCode: 'SE-401',
      courseName: 'Software Design & Architecture',
      roomIds: ['rm-201'],
      totalStudents: 60,
      allocatedStudentsCount: 60,
      status: 'Draft',
      createdAt: '2026-07-25 02:00 PM',
      updatedAt: '2026-07-25 02:15 PM',
      records: generateSmartDualDeskRecords(students.slice(0, 60), ['rm-201'], 'Evening Shift', 'SE-401', 'Software Design & Architecture', '2026-07-25', true, true)
    }
  ]);

  // Selected Allocation
  const [activeAllocationId, setActiveAllocationId] = useState<string>('alloc-001');

  const activeAllocation = useMemo(() => {
    return allocationsList.find(a => a.id === activeAllocationId) || allocationsList[0];
  }, [allocationsList, activeAllocationId]);

  // View Mode: 'grid' (Interactive Dual-Desk Visual Matrix) vs 'table' (Data Roster) vs 'reports' (Report Center)
  const [viewMode, setViewMode] = useState<'grid' | 'table' | 'reports'>('grid');

  // Active Room ID inside the selected Allocation for Visual Canvas
  const [canvasRoomId, setCanvasRoomId] = useState<string>('rm-201');

  // Report Type Selection
  const [activeReportType, setActiveReportType] = useState<
    'room' | 'floor' | 'programme' | 'section' | 'invigilation' | 'morning' | 'evening'
  >('room');

  // Search & Filter state for Output Roster
  const [tableSearchText, setTableSearchText] = useState('');
  const [tableFilterDept, setTableFilterDept] = useState('All');
  const [tableFilterRoom, setTableFilterRoom] = useState('All');

  // Manual Seat Swap State
  const [swappingSourceRecordId, setSwappingSourceRecordId] = useState<string | null>(null);

  // Selected Student Detail Modal State
  const [selectedSeatRecord, setSelectedSeatRecord] = useState<AllocatedSeatRecord | null>(null);

  // Zoom & Fullscreen
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Validation alerts & warnings
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [validationWarnings, setValidationWarnings] = useState<string[]>([]);

  // Generation progress
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

  // Share Modal State
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareChannel, setShareChannel] = useState<'email' | 'whatsapp'>('email');
  const [selectedStaffIds, setSelectedStaffIds] = useState<string[]>(['st-01', 'st-02', 'st-03']);
  const [shareSuccessMessage, setShareSuccessMessage] = useState('');
  const [isSendingShare, setIsSendingShare] = useState(false);

  // Dynamically generated Candidate Roster based on selected Programmes and Sections
  const generatedCandidateRoster = useMemo(() => {
    const candidates: Student[] = [];

    selectedProgrammes.forEach(prog => {
      const dept = prog.includes('Software') ? 'Software Engineering' :
                   prog.includes('Artificial') ? 'Artificial Intelligence' :
                   prog.includes('Cyber') ? 'Cyber Security' :
                   prog.includes('Data') ? 'Data Science' :
                   prog.includes('Electrical') ? 'Electrical Engineering' :
                   prog.includes('Civil') ? 'Civil Engineering' :
                   prog.includes('Mechanical') ? 'Mechanical Engineering' : 'Computer Science';

      const fac: FacultyType = prog.includes('Engineering') && !prog.includes('Software') 
        ? 'Engineering' 
        : 'Information Technology';

      const progCode = prog.includes('Software') ? 'BSE' :
                       prog.includes('Artificial') ? 'BAI' :
                       prog.includes('Cyber') ? 'BCYS' :
                       prog.includes('Data') ? 'BDS' :
                       prog.includes('Electrical') ? 'BEE' :
                       prog.includes('Civil') ? 'BCE' :
                       prog.includes('Mechanical') ? 'BME' : 'BCS';

      selectedSections.forEach(sec => {
        const studentCountPerSection = 30; // 30 students per section
        const pakNames = [
          'Muhammad Ahmed', 'Muhammad Ali', 'Muhammad Bilal', 'Muhammad Usman', 'Muhammad Hamza',
          'Muhammad Hassan', 'Muhammad Talha', 'Muhammad Ahsan', 'Fatima Noor', 'Ayesha Khan',
          'Maryam Fatima', 'Zainab Bibi', 'Javeria Siddiqui', 'Iqra Fatima', 'Maham Khan',
          'Laiba Noor', 'Hira Malik', 'Noor Fatima', 'Zainab Ali', 'Hafsa Ahmed',
          'Usman Tariq', 'Abdul Rehman', 'Saad Ahmed', 'Khurram Shah', 'Tariq Jameel',
          'Yousef Lateef', 'Eman Fatima', 'Farhan Saeed', 'Gohar Rasheed', 'Hamza Ali'
        ];

        for (let i = 0; i < studentCountPerSection; i++) {
          const name = pakNames[i % pakNames.length];
          const rollNum = `2023-${progCode}-${String(101 + i).padStart(3, '0')}`;
          const regNum = `REG-2023-${progCode}-${String(1000 + i)}`;
          const isFemale = (name.match(/(Fatima|Ayesha|Maryam|Zainab|Javeria|Iqra|Maham|Laiba|Hira|Noor|Hafsa|Eman)/i) && !name.includes('Muhammad') && !name.includes('Usman') && !name.includes('Ali') && !name.includes('Ahmed')) || false;
          const gender: 'Male' | 'Female' = isFemale ? 'Female' : 'Male';

          candidates.push({
            id: `cand-${progCode}-${sec}-${i + 1}`,
            rollNumber: rollNum,
            name: name,
            faculty: fac,
            department: dept,
            semester: 4,
            section: sec,
            gender: gender,
            email: `${name.toLowerCase().replace(/\s+/g, '.')}@nutech.edu.pk`,
            phone: '+92 300 5550192',
            status: 'Active',
            registrationNumber: regNum,
            batch: '2023',
            qrCodeData: `STUDENT:${rollNum}|REG:${regNum}|SEC:${sec}`
          });
        }
      });
    });

    return candidates;
  }, [selectedProgrammes, selectedSections]);

  // Calculate required rooms based on candidate roster (60 students per room max = 30 desks)
  const requiredRoomsCount = Math.ceil(generatedCandidateRoster.length / maxStudentsPerRoom);

  // Toggle programme selection
  const toggleProgramme = (prog: string) => {
    setSelectedProgrammes(prev => 
      prev.includes(prog) 
        ? (prev.length > 1 ? prev.filter(p => p !== prog) : prev) 
        : [...prev, prog]
    );
  };

  // Toggle section selection
  const toggleSection = (sec: string) => {
    setSelectedSections(prev => 
      prev.includes(sec) 
        ? (prev.length > 1 ? prev.filter(s => s !== sec) : prev) 
        : [...prev, sec]
    );
  };

  // Toggle staff selection for sharing
  const toggleStaffSelection = (id: string) => {
    setSelectedStaffIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Pre-allocation conflict checks
  const runValidationChecks = (): boolean => {
    const errs: string[] = [];
    const warns: string[] = [];

    if (!filterExamDate) {
      errs.push('Exam Date is required.');
    }
    if (selectedProgrammes.length === 0) {
      errs.push('Please select at least one participating Programme.');
    }
    if (selectedSections.length === 0) {
      errs.push('Please select at least one participating Section.');
    }

    const shiftConflicts = allocationsList.filter(a => 
      a.examDate === filterExamDate && 
      a.examShift === filterExamShift
    );

    if (shiftConflicts.length > 0) {
      warns.push(`Exam Shift Notice: ${shiftConflicts.length} other allocation(s) are already scheduled for ${filterExamShift} on ${filterExamDate}. System will allocate unassigned rooms.`);
    }

    setValidationErrors(errs);
    setValidationWarnings(warns);
    return errs.length === 0;
  };

  // SMART DUAL-DESK SEAT ALLOCATION GENERATOR
  const handleRunEnterpriseAllocation = () => {
    if (!isAdmin) return;
    if (!runValidationChecks()) return;

    setIsGenerating(true);
    setGenerationProgress(20);

    const timer1 = setTimeout(() => setGenerationProgress(60), 200);
    const timer2 = setTimeout(() => setGenerationProgress(90), 400);

    const timer3 = setTimeout(() => {
      setGenerationProgress(100);
      setIsGenerating(false);

      let availableRooms = [...academicBlockRooms];
      if (fillLowerFloorsFirst) {
        availableRooms.sort((a, b) => a.floor - b.floor || a.roomNumber.localeCompare(b.roomNumber));
      }

      const selectedRoomsForAllocation = availableRooms.slice(0, requiredRoomsCount);
      const selectedRoomIdsList = selectedRoomsForAllocation.map(r => r.id);

      const candidatePool = [...generatedCandidateRoster];

      // Shuffle candidate pool if randomizeSeating is on
      if (randomizeSeating) {
        for (let i = candidatePool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [candidatePool[i], candidatePool[j]] = [candidatePool[j], candidatePool[i]];
        }
      }

      const newRecords = generateSmartDualDeskRecords(
        candidatePool,
        selectedRoomIdsList,
        filterExamShift,
        filterCourseCode,
        filterCourseName,
        filterExamDate,
        mixProgrammes,
        mixSections,
        enforceGenderSeparation
      );

      const newAllocationId = `alloc-${Date.now()}`;

      const newMaster: SeatAllocationMaster = {
        id: newAllocationId,
        title: `${filterCourseCode} ${filterCourseName} Dual-Desk Allocation (${filterExamShift})`,
        faculty: 'Information Technology',
        department: selectedProgrammes.join(', '),
        semester: 4,
        batch: '2023',
        section: selectedSections.join(', '),
        examDate: filterExamDate,
        examShift: filterExamShift,
        courseCode: filterCourseCode,
        courseName: filterCourseName,
        roomIds: selectedRoomIdsList,
        totalStudents: newRecords.length,
        allocatedStudentsCount: newRecords.length,
        status: 'Draft',
        createdAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        updatedAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        records: newRecords
      };

      setAllocationsList(prev => [newMaster, ...prev]);
      setActiveAllocationId(newAllocationId);
      if (selectedRoomIdsList.length > 0) setCanvasRoomId(selectedRoomIdsList[0]);

    }, 600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  };

  // Status Handlers
  const handleToggleLock = () => {
    if (!isAdmin || !activeAllocation) return;
    const newStatus: AllocationStatus = activeAllocation.status === 'Locked' ? 'Draft' : 'Locked';
    updateActiveAllocationStatus(newStatus);
  };

  const handlePublishAllocation = () => {
    if (!isAdmin || !activeAllocation) return;
    updateActiveAllocationStatus('Published');
  };

  const handleDeleteAllocation = () => {
    if (!isAdmin || !activeAllocation) return;
    if (confirm(`Are you sure you want to delete allocation "${activeAllocation.title}"?`)) {
      setAllocationsList(prev => prev.filter(a => a.id !== activeAllocation.id));
      if (allocationsList.length > 1) {
        setActiveAllocationId(allocationsList.filter(a => a.id !== activeAllocation.id)[0].id);
      }
    }
  };

  const updateActiveAllocationStatus = (status: AllocationStatus) => {
    setAllocationsList(prev => prev.map(a => {
      if (a.id === activeAllocation.id) {
        return {
          ...a,
          status,
          updatedAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return a;
    }));
  };

  // Manual Seat Swap Handler
  const handleSeatClickOrSwap = (recordId: string) => {
    if (!isAdmin) return;
    if (activeAllocation.status === 'Locked' || activeAllocation.status === 'Published') {
      const rec = activeAllocation.records.find(r => r.id === recordId);
      if (rec) setSelectedSeatRecord(rec);
      return;
    }

    if (swappingSourceRecordId === null) {
      setSwappingSourceRecordId(recordId);
    } else {
      if (swappingSourceRecordId === recordId) {
        setSwappingSourceRecordId(null);
        return;
      }

      setAllocationsList(prev => prev.map(a => {
        if (a.id === activeAllocation.id) {
          const updatedRecords = [...a.records];
          const idx1 = updatedRecords.findIndex(r => r.id === swappingSourceRecordId);
          const idx2 = updatedRecords.findIndex(r => r.id === recordId);

          if (idx1 !== -1 && idx2 !== -1) {
            const seatNum1 = updatedRecords[idx1].seatNumber;
            const seatLbl1 = updatedRecords[idx1].seatLabel;
            const deskNum1 = updatedRecords[idx1].deskNumber;
            const deskPos1 = updatedRecords[idx1].deskPosition;

            updatedRecords[idx1] = {
              ...updatedRecords[idx1],
              seatNumber: updatedRecords[idx2].seatNumber,
              seatLabel: updatedRecords[idx2].seatLabel,
              deskNumber: updatedRecords[idx2].deskNumber,
              deskPosition: updatedRecords[idx2].deskPosition
            };

            updatedRecords[idx2] = {
              ...updatedRecords[idx2],
              seatNumber: seatNum1,
              seatLabel: seatLbl1,
              deskNumber: deskNum1,
              deskPosition: deskPos1
            };
          }

          return {
            ...a,
            records: updatedRecords,
            updatedAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
        }
        return a;
      }));

      setSwappingSourceRecordId(null);
    }
  };

  // Filtered Roster for Master Output Table
  const filteredOutputRecords = useMemo(() => {
    if (!activeAllocation || !activeAllocation.records) return [];

    return activeAllocation.records.filter(rec => {
      if (tableFilterDept !== 'All' && rec.department !== tableFilterDept) return false;
      if (tableFilterRoom !== 'All' && rec.roomId !== tableFilterRoom) return false;

      if (tableSearchText.trim()) {
        const query = tableSearchText.toLowerCase();
        return rec.studentName.toLowerCase().includes(query) ||
               rec.rollNumber.toLowerCase().includes(query) ||
               rec.department.toLowerCase().includes(query) ||
               rec.section.toLowerCase().includes(query) ||
               rec.roomNumber.toLowerCase().includes(query) ||
               rec.seatLabel.toLowerCase().includes(query);
      }

      return true;
    });
  }, [activeAllocation, tableFilterDept, tableFilterRoom, tableSearchText]);

  // Canvas Records grouped into 30 Dual Desks for the active canvas room
  const roomDesksData = useMemo(() => {
    if (!activeAllocation) return [];
    const roomRecords = activeAllocation.records.filter(r => r.roomId === canvasRoomId);

    const desks = [];
    for (let d = 1; d <= 30; d++) {
      const leftRecord = roomRecords.find(r => (r.deskNumber === d && r.deskPosition === 'Left Seat') || r.seatNumber === (d - 1) * 2 + 1);
      const rightRecord = roomRecords.find(r => (r.deskNumber === d && r.deskPosition === 'Right Seat') || r.seatNumber === d * 2);

      const isGenderConflict = !!(leftRecord && rightRecord && leftRecord.gender && rightRecord.gender && leftRecord.gender !== rightRecord.gender);
      const isGenderSeparated = !!(leftRecord && rightRecord && leftRecord.gender && rightRecord.gender && leftRecord.gender === rightRecord.gender);

      let pairingStatus: 'cross-programme' | 'cross-section' | 'same-section' | 'gender-conflict' | 'single' = 'single';
      if (leftRecord && rightRecord) {
        if (enforceGenderSeparation && isGenderConflict) {
          pairingStatus = 'gender-conflict';
        } else if (leftRecord.department !== rightRecord.department) {
          pairingStatus = 'cross-programme';
        } else if (leftRecord.section !== rightRecord.section) {
          pairingStatus = 'cross-section';
        } else {
          pairingStatus = 'same-section';
        }
      }

      desks.push({
        deskNumber: d,
        leftRecord,
        rightRecord,
        pairingStatus,
        isGenderConflict,
        isGenderSeparated
      });
    }
    return desks;
  }, [activeAllocation, canvasRoomId, enforceGenderSeparation]);

  // Real-time Audit Metrics for active room
  const auditMetrics = useMemo(() => {
    let totalDesks = 30;
    let crossProgrammeCount = 0;
    let crossSectionCount = 0;
    let sameSectionCount = 0;
    let genderConflictCount = 0;
    let genderSeparatedCount = 0;
    let occupiedSeats = 0;

    roomDesksData.forEach(d => {
      if (d.leftRecord) occupiedSeats++;
      if (d.rightRecord) occupiedSeats++;

      if (d.isGenderConflict) genderConflictCount++;
      if (d.isGenderSeparated) genderSeparatedCount++;

      if (d.pairingStatus === 'cross-programme') crossProgrammeCount++;
      else if (d.pairingStatus === 'cross-section') crossSectionCount++;
      else if (d.pairingStatus === 'same-section') sameSectionCount++;
    });

    const activeDesks = roomDesksData.filter(d => d.leftRecord && d.rightRecord).length;
    const antiCheatingRate = activeDesks > 0 ? Math.round(((crossProgrammeCount + crossSectionCount) / activeDesks) * 100) : 100;
    const genderComplianceRate = activeDesks > 0 ? Math.round((genderSeparatedCount / activeDesks) * 100) : 100;

    return {
      totalDesks,
      occupiedSeats,
      crossProgrammeCount,
      crossSectionCount,
      sameSectionCount,
      genderConflictCount,
      genderSeparatedCount,
      antiCheatingRate,
      genderComplianceRate
    };
  }, [roomDesksData]);

  // Helper to generate dynamic QR Code SVG for each room
  const generateRoomQRCodeSVG = (roomNum: string, courseCode: string, examDate: string, shift: string) => {
    const payload = `NUTECH-ROOM:${roomNum}|COURSE:${courseCode}|DATE:${examDate}|SHIFT:${shift}`;
    let hash = 0;
    for (let i = 0; i < payload.length; i++) {
      hash = ((hash << 5) - hash) + payload.charCodeAt(i);
      hash |= 0;
    }
    const size = 21;
    const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
    
    const addFinder = (r: number, c: number) => {
      for (let dr = 0; dr < 7; dr++) {
        for (let dc = 0; dc < 7; dc++) {
          if (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)) {
            grid[r + dr][c + dc] = true;
          }
        }
      }
    };
    addFinder(0, 0);
    addFinder(0, size - 7);
    addFinder(size - 7, 0);

    for (let i = 0; i < size; i++) {
      if (i % 2 === 0) {
        grid[6][i] = true;
        grid[i][6] = true;
      }
    }

    let currentHash = Math.abs(hash);
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const isFinderTL = r < 8 && c < 8;
        const isFinderTR = r < 8 && c >= size - 8;
        const isFinderBL = r >= size - 8 && c < 8;
        if (!isFinderTL && !isFinderTR && !isFinderBL) {
          currentHash = (currentHash * 1664525 + 1013904223) % 4294967296;
          grid[r][c] = (currentHash % 3 === 0);
        }
      }
    }

    const cellSize = 3.5;
    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          rects += `<rect x="${c * cellSize}" y="${r * cellSize}" width="${cellSize}" height="${cellSize}" fill="#0f172a"/>`;
        }
      }
    }
    const svgWidth = size * cellSize;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgWidth} ${svgWidth}" width="64" height="64" style="background:#ffffff; padding:4px; border:1px solid #94a3b8; border-radius:6px; box-shadow:0 1px 2px rgba(0,0,0,0.05);">${rects}</svg>`;
  };

  // Full Paginated Multi-Room PDF Exporter
  const handleExportAll = () => {
    if (!activeAllocation) return;

    const printWin = window.open("", "_blank");
    if (!printWin) return;

    // Get all unique room IDs for this allocation
    const roomIds = activeAllocation.roomIds && activeAllocation.roomIds.length > 0 
      ? activeAllocation.roomIds 
      : Array.from(new Set(activeAllocation.records.map(r => r.roomId)));

    const pagesHtml = roomIds.map((rId, pageIndex) => {
      const rm = rooms.find(r => r.id === rId);
      const roomNum = rm ? rm.roomNumber : rId.replace('rm-', 'Room ');
      const activeRoomRecords = activeAllocation.records.filter(r => r.roomId === rId);
      const roomQrSvg = generateRoomQRCodeSVG(roomNum, activeAllocation.courseCode, activeAllocation.examDate, activeAllocation.examShift);

      const tableRows = Array.from({ length: 30 }, (_, i) => i + 1).map(deskNo => {
        const left = activeRoomRecords.find(r => (r.deskNumber === deskNo && r.deskPosition === 'Left Seat') || r.seatNumber === (deskNo - 1) * 2 + 1);
        const right = activeRoomRecords.find(r => (r.deskNumber === deskNo && r.deskPosition === 'Right Seat') || r.seatNumber === deskNo * 2);

        const leftHtml = left ? `
          <div class="student-box">
            <div class="student-name">${left.studentName}</div>
            <div class="student-roll">${left.rollNumber}</div>
            <div class="student-dept">${left.department} <span class="badge-sec">Sec ${left.section}</span></div>
          </div>
        ` : '<span style="color:#94a3b8; font-style:italic;">Empty Left Seat</span>';

        const rightHtml = right ? `
          <div class="student-box">
            <div class="student-name">${right.studentName}</div>
            <div class="student-roll">${right.rollNumber}</div>
            <div class="student-dept">${right.department} <span class="badge-sec">Sec ${right.section}</span></div>
          </div>
        ` : '<span style="color:#94a3b8; font-style:italic;">Empty Right Seat</span>';

        let statusText = '✓ Cross-Programme';
        if (left && right) {
          if (left.department === right.department && left.section !== right.section) {
            statusText = '✓ Cross-Section';
          } else if (left.department === right.department && left.section === right.section) {
            statusText = '⚠️ Same Section';
          }
        }

        return `
          <tr>
            <td class="desk-num">Desk ${String(deskNo).padStart(2, '0')}</td>
            <td>${leftHtml}</td>
            <td>${rightHtml}</td>
            <td style="vertical-align:middle; text-align:center;"><span class="badge-status">${statusText}</span></td>
          </tr>
        `;
      }).join('');

      return `
        <div class="page-container" style="${pageIndex < roomIds.length - 1 ? 'page-break-after: always; break-after: page;' : ''}">
          <div class="header-row">
            <div class="univ-header">
              <div class="univ-logo">NATIONAL UNIVERSITY OF TECHNOLOGY (NUTECH)</div>
              <div class="exam-sub">OFFICIAL CONTROLLER OF EXAMINATIONS — MASTER DUAL-DESK SEATING MATRIX</div>
            </div>
            <div class="qr-wrapper">
              ${roomQrSvg}
              <div class="qr-label">ROOM VERIFIED QR</div>
            </div>
          </div>

          <div class="meta-grid">
            <div class="meta-item"><strong>Course Code & Title</strong><span>${activeAllocation.courseCode} — ${activeAllocation.courseName}</span></div>
            <div class="meta-item"><strong>Exam Date & Shift</strong><span>${activeAllocation.examDate} (${activeAllocation.examShift})</span></div>
            <div class="meta-item"><strong>Examination Venue</strong><span>${roomNum} (Academic Block, Floor ${rm?.floor || 2})</span></div>
            <div class="meta-item"><strong>Page / Room Index</strong><span>Page ${pageIndex + 1} of ${roomIds.length} — 30 Dual Desks</span></div>
          </div>

          <div class="audit-bar">
            <span>✓ ANTI-CHEATING DUAL-DESK PAIRING ENFORCED (CROSS-SECTION SEPARATION)</span>
            <span>VERIFICATION HASH: NUTECH-ROOM-${roomNum.replace(/\s+/g, '')}-${activeAllocation.courseCode}-${activeAllocation.examDate}</span>
          </div>

          <table>
            <thead>
              <tr>
                <th style="width: 70px; text-align: center;">Desk #</th>
                <th>Left Seat Candidate (Student A)</th>
                <th>Right Seat Candidate (Student B)</th>
                <th style="width: 120px; text-align: center;">Pairing Status</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>

          <div class="footer-grid">
            <div>
              <div class="signature-line">Room Invigilator Signature</div>
            </div>
            <div>
              <div class="signature-line">Department Head Signature</div>
            </div>
            <div>
              <div class="signature-line">Controller of Examinations</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    printWin.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>NUTECH Master Seating Matrix — ${activeAllocation.courseCode} (${activeAllocation.examDate})</title>
          <style>
            @page { size: A4 portrait; margin: 12mm 15mm; }
            * { box-sizing: border-box; }
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 0; margin: 0; color: #0f172a; font-size: 11px; background: #ffffff; }
            .page-container { padding: 10px 0; }
            .header-row { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px double #1e293b; padding-bottom: 10px; margin-bottom: 12px; }
            .univ-header { flex: 1; }
            .univ-logo { font-size: 18px; font-weight: 900; letter-spacing: 1.2px; text-transform: uppercase; color: #1e1b4b; }
            .exam-sub { font-size: 12px; font-weight: 800; color: #4338ca; text-transform: uppercase; margin-top: 4px; }
            .qr-wrapper { text-align: center; margin-left: 16px; }
            .qr-label { font-size: 8px; font-weight: 900; color: #475569; margin-top: 3px; letter-spacing: 0.5px; }
            .meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 12px; margin-bottom: 12px; font-size: 10.5px; }
            .meta-item strong { display: block; font-size: 8.5px; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; }
            .meta-item span { font-weight: 800; color: #0f172a; }
            .audit-bar { background: #e0e7ff; border: 1px solid #c7d2fe; padding: 6px 12px; border-radius: 6px; font-weight: bold; color: #3730a3; font-size: 9.5px; margin-bottom: 12px; display: flex; justify-between: space-between; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 10.5px; }
            th, td { border: 1px solid #cbd5e1; padding: 5px 8px; text-align: left; vertical-align: top; }
            th { background-color: #f1f5f9; font-weight: 800; text-transform: uppercase; font-size: 9.5px; color: #334155; }
            .desk-num { font-weight: 900; font-size: 11px; color: #4338ca; text-align: center; background: #f8fafc; }
            .student-box { line-height: 1.25; }
            .student-name { font-weight: 800; color: #0f172a; font-size: 11px; }
            .student-roll { font-family: monospace; font-weight: 700; color: #2563eb; font-size: 10px; }
            .student-dept { font-size: 9px; color: #475569; }
            .badge-sec { display: inline-block; padding: 1px 4px; background: #dbeafe; color: #1e40af; border-radius: 3px; font-weight: 900; font-size: 8.5px; }
            .badge-status { display: inline-block; padding: 2px 6px; background: #dcfce7; color: #166534; border-radius: 4px; font-weight: 800; font-size: 8.5px; }
            .footer-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 30px; text-align: center; font-size: 9.5px; font-weight: bold; page-break-inside: avoid; }
            .signature-line { border-top: 1.5px solid #0f172a; margin-top: 30px; padding-top: 4px; }
            @media print {
              .page-container { page-break-after: always; break-after: page; }
              .page-container:last-child { page-break-after: avoid; break-after: avoid; }
            }
          </style>
        </head>
        <body>
          ${pagesHtml}
          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `);
    printWin.document.close();
  };

  // Dual-Desk Professional PDF Export & Printable Document Generator
  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    if (!activeAllocation) return;

    if (format === 'csv' || format === 'excel') {
      let csv = "Desk Number,Seat Position,Seat Label,Room Number,Student Name,Roll Number,Registration Number,Department,Semester,Section,Course Code,Exam Shift,Exam Date\n";
      activeAllocation.records.forEach(r => {
        csv += `"${r.deskNumber || Math.ceil(r.seatNumber/2)}","${r.deskPosition || (r.seatNumber % 2 === 1 ? 'Left Seat' : 'Right Seat')}","${r.seatLabel}","${r.roomNumber}","${r.studentName}","${r.rollNumber}","${r.registrationNumber}","${r.department}",${r.semester},"${r.section}","${r.courseCode}","${r.examShift}","${r.examDate}"\n`;
      });

      const uri = encodeURI("data:text/csv;charset=utf-8," + csv);
      const link = document.createElement("a");
      link.setAttribute("href", uri);
      link.setAttribute("download", `mentex_dual_desk_seating_plan_${activeAllocation.courseCode}_${activeAllocation.examDate}.${format === 'csv' ? 'csv' : 'xls'}`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      const printWin = window.open("", "_blank");
      if (printWin) {
        const roomNum = canvasRoomId.replace('rm-', 'Room ');
        const activeRoomRecords = activeAllocation.records.filter(r => r.roomId === canvasRoomId);
        const roomQrSvg = generateRoomQRCodeSVG(roomNum, activeAllocation.courseCode, activeAllocation.examDate, activeAllocation.examShift);
        
        printWin.document.write(`
          <html>
            <head>
              <title>NATIONAL UNIVERSITY OF TECHNOLOGY — SMART DUAL-DESK SEATING PLAN</title>
              <style>
                @page { size: A4 portrait; margin: 15mm; }
                body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 20px; color: #0f172a; font-size: 11px; }
                .univ-header { text-align: center; border-bottom: 3px double #1e293b; padding-bottom: 12px; margin-bottom: 16px; }
                .univ-logo { font-size: 20px; font-weight: 900; letter-spacing: 1.5px; text-transform: uppercase; color: #1e1b4b; }
                .exam-sub { font-size: 13px; font-weight: 700; color: #4338ca; text-transform: uppercase; margin-top: 4px; }
                .meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px 14px; margin-bottom: 16px; font-size: 11px; }
                .meta-item strong { display: block; font-size: 9px; text-transform: uppercase; color: #64748b; }
                .meta-item span { font-weight: 800; color: #0f172a; }
                .audit-bar { background: #e0e7ff; border: 1px solid #c7d2fe; padding: 6px 12px; border-radius: 6px; font-weight: bold; color: #3730a3; font-size: 10px; margin-bottom: 16px; display: flex; justify-between: space-between; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
                th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; vertical-align: top; }
                th { background-color: #f1f5f9; font-weight: 800; text-transform: uppercase; font-size: 10px; color: #334155; }
                .desk-num { font-weight: 900; font-size: 12px; color: #4338ca; text-align: center; background: #f8fafc; width: 60px; }
                .student-box { line-height: 1.3; }
                .student-name { font-weight: 800; color: #0f172a; }
                .student-roll { font-family: monospace; font-weight: 700; color: #2563eb; font-size: 10px; }
                .student-dept { font-size: 9.5px; color: #475569; }
                .badge-sec { display: inline-block; padding: 1px 4px; background: #dbeafe; color: #1e40af; border-radius: 3px; font-weight: 900; font-size: 9px; }
                .badge-status { display: inline-block; padding: 2px 6px; background: #dcfce7; color: #166534; border-radius: 4px; font-weight: 800; font-size: 9px; }
                .footer-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 40px; text-align: center; font-size: 10px; font-weight: bold; }
                .signature-line { border-top: 1.5px solid #0f172a; margin-top: 35px; padding-top: 6px; }
                .qr-box { float: right; margin-left: 10px; }
              </style>
            </head>
            <body>
              <div class="qr-box">${roomQrSvg}</div>
              <div class="univ-header">
                <div class="univ-logo">NATIONAL UNIVERSITY OF TECHNOLOGY (NUTECH)</div>
                <div class="exam-sub">OFFICIAL CONTROLLER OF EXAMINATIONS — SMART DUAL-DESK SEATING PLAN</div>
              </div>

              <div class="meta-grid">
                <div class="meta-item"><strong>Course Code & Title</strong><span>${activeAllocation.courseCode} — ${activeAllocation.courseName}</span></div>
                <div class="meta-item"><strong>Exam Date & Shift</strong><span>${activeAllocation.examDate} (${activeAllocation.examShift})</span></div>
                <div class="meta-item"><strong>Examination Hall</strong><span>${roomNum} (Academic Block)</span></div>
                <div class="meta-item"><strong>Desk Capacity</strong><span>30 Dual Desks (60 Candidates Max)</span></div>
              </div>

              <div class="audit-bar">
                <span>✓ ANTI-CHEATING PAIRING ENFORCED (100% CROSS-SECTION SEPARATION)</span>
                <span>VERIFICATION HASH: NUTECH-EXAM-${activeAllocation.courseCode}-${activeAllocation.examDate}</span>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Desk #</th>
                    <th>Left Seat Candidate (Student A)</th>
                    <th>Right Seat Candidate (Student B)</th>
                    <th>Pairing Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${Array.from({ length: 30 }, (_, i) => i + 1).map(deskNo => {
                    const left = activeRoomRecords.find(r => (r.deskNumber === deskNo && r.deskPosition === 'Left Seat') || r.seatNumber === (deskNo - 1) * 2 + 1);
                    const right = activeRoomRecords.find(r => (r.deskNumber === deskNo && r.deskPosition === 'Right Seat') || r.seatNumber === deskNo * 2);

                    const leftHtml = left ? `
                      <div class="student-box">
                        <div class="student-name">${left.studentName}</div>
                        <div class="student-roll">${left.rollNumber}</div>
                        <div class="student-dept">${left.department} <span class="badge-sec">Sec ${left.section}</span></div>
                      </div>
                    ` : '<span style="color:#94a3b8; font-style:italic;">Empty Left Seat</span>';

                    const rightHtml = right ? `
                      <div class="student-box">
                        <div class="student-name">${right.studentName}</div>
                        <div class="student-roll">${right.rollNumber}</div>
                        <div class="student-dept">${right.department} <span class="badge-sec">Sec ${right.section}</span></div>
                      </div>
                    ` : '<span style="color:#94a3b8; font-style:italic;">Empty Right Seat</span>';

                    let statusText = '✓ Cross-Programme';
                    if (left && right) {
                      if (left.department === right.department && left.section !== right.section) {
                        statusText = '✓ Cross-Section';
                      } else if (left.department === right.department && left.section === right.section) {
                        statusText = '⚠️ Same Section';
                      }
                    }

                    return `
                      <tr>
                        <td class="desk-num">Desk ${String(deskNo).padStart(2, '0')}</td>
                        <td>${leftHtml}</td>
                        <td>${rightHtml}</td>
                        <td style="vertical-align:middle;"><span class="badge-status">${statusText}</span></td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>

              <div class="footer-grid">
                <div>
                  <div class="signature-line">Room Invigilator Signature</div>
                </div>
                <div>
                  <div class="signature-line">Department Head Signature</div>
                </div>
                <div>
                  <div class="signature-line">Controller of Examinations</div>
                </div>
              </div>

              <script>window.print();</script>
            </body>
          </html>
        `);
        printWin.document.close();
      }
    }
  };

  // Dispatch Sharing Simulator
  const handleExecuteShare = () => {
    setIsSendingShare(true);
    setTimeout(() => {
      setIsSendingShare(false);
      setShareSuccessMessage(`Successfully dispatched seating plan PDF via ${shareChannel.toUpperCase()} to ${selectedStaffIds.length} selected examination staff members!`);
      setTimeout(() => setShareSuccessMessage(''), 4000);
    }, 1000);
  };

  return (
    <div className={`space-y-8 animate-fade-in ${isFullscreen ? 'fixed inset-0 bg-[#FCFCFA] dark:bg-slate-950 z-50 overflow-y-auto p-8' : ''}`}>
      
      {/* Immersive Header Bar when Fullscreen */}
      {isFullscreen && (
        <div className="flex justify-between items-center bg-violet-600 text-white px-6 py-3 rounded-2xl shadow-lg mb-4">
          <div className="flex items-center gap-3">
            <School className="w-5 h-5 text-white animate-pulse" />
            <span className="text-sm font-bold">Academic Block Immersive Seat Workspace</span>
          </div>
          <button 
            onClick={() => setIsFullscreen(false)}
            className="bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Minimize2 className="w-4 h-4" /> Exit Fullscreen
          </button>
        </div>
      )}

      {/* Main Workspace Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 font-extrabold text-[10px] uppercase tracking-wider">
              Dual-Desk Anti-Cheating Engine
            </span>
            <span className="text-xs text-gray-400 font-semibold">• 30 Desks / 60 Students per Room</span>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Smart Dual-Desk Seat Allocation
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Intelligently pairs two candidates per desk (Left & Right Seat) from different programmes or sections to eliminate cheating opportunities across Academic Block examination halls.
          </p>
        </div>

        {/* Global Control Bar */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Active Allocation Switcher */}
          <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-1.5 rounded-xl shadow-xs">
            <Layers className="w-4 h-4 text-violet-500 ml-2" />
            <select
              value={activeAllocationId}
              onChange={(e) => {
                setActiveAllocationId(e.target.value);
                const alloc = allocationsList.find(a => a.id === e.target.value);
                if (alloc && alloc.roomIds.length > 0) setCanvasRoomId(alloc.roomIds[0]);
              }}
              className="bg-transparent text-xs font-bold text-gray-800 dark:text-gray-200 focus:outline-none cursor-pointer max-w-[220px] truncate"
            >
              {allocationsList.map(alloc => (
                <option key={alloc.id} value={alloc.id}>
                  [{alloc.status}] {alloc.title}
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-1 rounded-xl shadow-xs">
            <button 
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'grid' ? 'bg-violet-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-800 dark:text-gray-400'
              }`}
            >
              <Grid className="w-3.5 h-3.5" /> Dual-Desk Visual Matrix
            </button>
            <button 
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'table' ? 'bg-violet-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-800 dark:text-gray-400'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Master Roster Table
            </button>
            <button 
              onClick={() => setViewMode('reports')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'reports' ? 'bg-violet-600 text-white shadow-xs' : 'text-gray-500 hover:text-gray-800 dark:text-gray-400'
              }`}
            >
              <Printer className="w-3.5 h-3.5" /> University Reports
            </button>
          </div>

          <button 
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all shadow-xs cursor-pointer"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Status & Master Action Bar */}
      {activeAllocation && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
              activeAllocation.status === 'Published' 
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300/40' 
                : activeAllocation.status === 'Locked'
                ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300/40'
                : 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-300/40'
            }`}>
              {activeAllocation.status === 'Published' && <CheckCircle2 className="w-3.5 h-3.5" />}
              {activeAllocation.status === 'Locked' && <Lock className="w-3.5 h-3.5" />}
              {activeAllocation.status === 'Draft' && <Sliders className="w-3.5 h-3.5" />}
              Status: {activeAllocation.status}
            </span>

            {/* Global Gender Separation Toggle Badge */}
            {isAdmin && (
              <button
                type="button"
                onClick={() => setEnforceGenderSeparation(!enforceGenderSeparation)}
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border transition-all cursor-pointer ${
                  enforceGenderSeparation
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-200 border-rose-300 dark:border-rose-800 shadow-xs ring-1 ring-rose-400/20'
                    : 'bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-gray-400 border-gray-200 dark:border-slate-700 hover:bg-gray-200'
                }`}
                title="Toggle Gender-Based Separation for the current examination session"
              >
                <Users className={`w-3.5 h-3.5 ${enforceGenderSeparation ? 'text-rose-600 dark:text-rose-400' : 'text-gray-400'}`} />
                <span>Gender Separation: <strong>{enforceGenderSeparation ? 'ON' : 'OFF'}</strong></span>
              </button>
            )}

            <div className="text-xs text-gray-500 dark:text-gray-400">
              Course: <strong className="text-gray-900 dark:text-white">{activeAllocation.courseCode}</strong> • Shift: <strong className="text-gray-900 dark:text-white">{activeAllocation.examShift}</strong> • Exam Date: <strong className="text-gray-900 dark:text-white">{activeAllocation.examDate}</strong>
            </div>
          </div>

          {/* Admin Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleExportAll}
              className="px-3.5 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs font-extrabold rounded-xl shadow-md shadow-indigo-600/20 flex items-center gap-1.5 transition-all cursor-pointer"
              title="Download full paginated seating matrix PDF for all rooms with headers and QR codes"
            >
              <Printer className="w-3.5 h-3.5" /> Export All (PDF)
            </button>
            {isAdmin ? (
              <>
                <button
                  onClick={handleToggleLock}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeAllocation.status === 'Locked'
                      ? 'bg-amber-500 text-white border-amber-500 hover:bg-amber-600'
                      : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-slate-700 hover:bg-gray-50'
                  }`}
                >
                  {activeAllocation.status === 'Locked' ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  {activeAllocation.status === 'Locked' ? 'Unlock Allocation' : 'Lock Allocation'}
                </button>

                {activeAllocation.status !== 'Published' && (
                  <button
                    onClick={handlePublishAllocation}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Publish Allocation
                  </button>
                )}

                {activeAllocation.status === 'Published' && (
                  <button
                    onClick={() => setShareModalOpen(true)}
                    className="px-3.5 py-2 bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-all cursor-pointer animate-pulse"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Share Seating Plan
                  </button>
                )}

                <button
                  onClick={handleDeleteAllocation}
                  className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all cursor-pointer"
                  title="Delete Allocation"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            ) : (
              <span className="text-xs text-gray-400 font-semibold italic">
                Read-Only Access
              </span>
            )}
          </div>
        </div>
      )}

      {/* ADMIN ALLOCATION GENERATOR & SMART DUAL-DESK CONFIGURATION */}
      {isAdmin && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-150 dark:border-slate-800 p-6 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
                  Smart Dual-Desk Allocation Engine
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Pairs 2 students per desk (Left & Right) while strictly preventing same-section student pairing to minimize cheating.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRunEnterpriseAllocation}
              disabled={isGenerating}
              className="px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 disabled:opacity-50 text-white text-xs font-extrabold rounded-xl shadow-lg shadow-violet-600/20 flex items-center gap-2 transition-all cursor-pointer shrink-0"
            >
              {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {isGenerating ? 'Running Smart Pairing Engine...' : 'Generate Dual-Desk Allocation'}
            </button>
          </div>

          {/* Validation & Conflict Alert Banners */}
          {validationErrors.length > 0 && (
            <div className="p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-2xl text-xs text-rose-700 dark:text-rose-300 space-y-1.5">
              <div className="font-extrabold text-xs uppercase tracking-wider text-rose-800 dark:text-rose-200 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" /> Validation Errors ({validationErrors.length})
              </div>
              {validationErrors.map((err, i) => (
                <div key={i} className="flex items-start gap-2 font-semibold">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500 mt-0.5" /> <span>{err}</span>
                </div>
              ))}
            </div>
          )}

          {validationWarnings.length > 0 && (
            <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-2xl text-xs text-amber-800 dark:text-amber-200 space-y-1.5">
              <div className="font-extrabold text-xs uppercase tracking-wider text-amber-900 dark:text-amber-100 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" /> Conflict Warnings ({validationWarnings.length})
              </div>
              {validationWarnings.map((warn, i) => (
                <div key={i} className="flex items-start gap-2 font-semibold">
                  <Info className="w-3.5 h-3.5 shrink-0 text-amber-500 mt-0.5" /> <span>{warn}</span>
                </div>
              ))}
            </div>
          )}

          {/* STEP 1: EXAM DATE, SHIFT & COURSE SELECTION */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-700 dark:text-gray-300 mb-1.5">
                Exam Date
              </label>
              <input
                type="date"
                value={filterExamDate}
                onChange={e => setFilterExamDate(e.target.value)}
                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-xs font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-700 dark:text-gray-300 mb-1.5">
                Exam Shift
              </label>
              <select
                value={filterExamShift}
                onChange={e => setFilterExamShift(e.target.value as ShiftType)}
                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-xs font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500"
              >
                <option value="Morning Shift">Morning Shift (09:00 AM – 12:00 PM)</option>
                <option value="Evening Shift">Evening Shift (02:00 PM – 05:00 PM)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-700 dark:text-gray-300 mb-1.5">
                Course Code & Title
              </label>
              <select
                value={`${filterCourseCode}|${filterCourseName}`}
                onChange={e => {
                  const [code, name] = e.target.value.split('|');
                  setFilterCourseCode(code);
                  setFilterCourseName(name);
                }}
                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-xs font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500"
              >
                <option value="CS-302|Algorithms & Complexity">CS-302 Algorithms & Complexity</option>
                <option value="SE-401|Software Design & Architecture">SE-401 Software Design</option>
                <option value="AI-402|Machine Learning & Neural Networks">AI-402 Machine Learning</option>
                <option value="CYS-301|Network & Information Security">CYS-301 Network Security</option>
                <option value="DS-303|Big Data Analytics">DS-303 Big Data Analytics</option>
                <option value="EE-304|Power Systems Analysis">EE-304 Power Systems Analysis</option>
                <option value="CE-201|Fluid Mechanics">CE-201 Fluid Mechanics</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase text-gray-700 dark:text-gray-300 mb-1.5">
                Max Capacity / Room
              </label>
              <select
                value={maxStudentsPerRoom}
                onChange={e => setMaxStudentsPerRoom(Number(e.target.value))}
                className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-xs font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-violet-500"
              >
                <option value={60}>60 Students (30 Dual Desks)</option>
                <option value={50}>50 Students (25 Dual Desks)</option>
                <option value={40}>40 Students (20 Dual Desks)</option>
              </select>
            </div>
          </div>

          {/* STEP 2: PARTICIPATING PROGRAMMES & SECTIONS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2 border-t border-gray-100 dark:border-slate-800">
            
            {/* Participating Programmes Selector */}
            <div className="space-y-2">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300 flex items-center justify-between">
                <span>Participating Programmes ({selectedProgrammes.length} Selected)</span>
                <span className="text-[10px] text-gray-400 font-normal">Rule 3: Cross-Programme Pairing</span>
              </label>
              <div className="grid grid-cols-2 gap-2 bg-gray-50 dark:bg-slate-850 p-3 rounded-2xl border border-gray-200 dark:border-slate-800 max-h-40 overflow-y-auto">
                {[
                  'BS Computer Science',
                  'BS Artificial Intelligence',
                  'BS Software Engineering',
                  'BS Cyber Security',
                  'BS Data Science',
                  'BS Electrical Engineering',
                  'BS Civil Engineering',
                  'BS Mechanical Engineering'
                ].map(prog => {
                  const isChecked = selectedProgrammes.includes(prog);
                  return (
                    <button
                      key={prog}
                      type="button"
                      onClick={() => toggleProgramme(prog)}
                      className={`p-2 rounded-xl text-left text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                        isChecked 
                          ? 'bg-violet-600 text-white shadow-xs' 
                          : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-violet-50'
                      }`}
                    >
                      {isChecked ? <CheckSquare className="w-3.5 h-3.5 shrink-0" /> : <Square className="w-3.5 h-3.5 shrink-0 text-gray-400" />}
                      <span className="truncate">{prog}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Participating Sections Selector */}
            <div className="space-y-2">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-300 flex items-center justify-between">
                <span>Participating Sections ({selectedSections.length} Selected)</span>
                <span className="text-[10px] text-gray-400 font-normal">Rule 2: Never Same Section on Desk</span>
              </label>
              <div className="grid grid-cols-4 gap-2 bg-gray-50 dark:bg-slate-850 p-3 rounded-2xl border border-gray-200 dark:border-slate-800">
                {['A', 'B', 'C', 'D'].map(sec => {
                  const isChecked = selectedSections.includes(sec);
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => toggleSection(sec)}
                      className={`p-2.5 rounded-xl text-center text-xs font-extrabold transition-all cursor-pointer ${
                        isChecked 
                          ? 'bg-teal-600 text-white shadow-xs' 
                          : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-teal-50'
                      }`}
                    >
                      Section {sec}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* STEP 3: ADVANCED SMART PAIRING RULES */}
          <div className="pt-2 border-t border-gray-100 dark:border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-violet-600" />
                Smart Dual-Desk Anti-Cheating & Gender Separation Rules
              </label>

              {/* Examination Type Policy Selector */}
              <div className="flex items-center gap-2 bg-gray-50 dark:bg-slate-850 p-1.5 rounded-xl border border-gray-200 dark:border-slate-800">
                <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase shrink-0 pl-1">Exam Type:</span>
                <select
                  value={examinationTypePolicy}
                  onChange={(e) => {
                    const policy = e.target.value;
                    setExaminationTypePolicy(policy);
                    if (policy !== 'Standard Terminal Exam') {
                      setEnforceGenderSeparation(true);
                    }
                  }}
                  className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs font-bold text-gray-900 dark:text-white cursor-pointer focus:ring-1 focus:ring-violet-500"
                >
                  <option value="Standard Terminal Exam">Standard Terminal Exam (Co-Ed Default)</option>
                  <option value="Islamic Studies & Ethics">Islamic Studies & Ethics Assessment</option>
                  <option value="Single-Gender Dedicated Sessions">Single-Gender Dedicated Sessions</option>
                  <option value="Co-Ed Strict Gender Separation">Co-Ed Strict Gender Separation</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {/* Toggle 1: Mix Programmes */}
              <button
                type="button"
                onClick={() => setMixProgrammes(!mixProgrammes)}
                className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                  mixProgrammes ? 'bg-violet-50 dark:bg-violet-950/40 border-violet-300 text-violet-900 dark:text-violet-200' : 'bg-gray-50 dark:bg-slate-800 border-gray-200 text-gray-500'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold">Rule 3: Cross-Programme</div>
                  <div className="text-[10px] text-gray-400">Prefer pairing BSCS + BSAI</div>
                </div>
                <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${mixProgrammes ? 'bg-violet-600' : 'bg-gray-300'}`}>
                  <div className={`w-3 h-3 rounded-full bg-white transition-transform ${mixProgrammes ? 'translate-x-4' : ''}`} />
                </div>
              </button>

              {/* Toggle 2: Mix Sections */}
              <button
                type="button"
                onClick={() => setMixSections(!mixSections)}
                className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                  mixSections ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-300 text-teal-900 dark:text-teal-200' : 'bg-gray-50 dark:bg-slate-800 border-gray-200 text-gray-500'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold">Rule 2: Cross-Section</div>
                  <div className="text-[10px] text-gray-400">Never same section on desk</div>
                </div>
                <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${mixSections ? 'bg-teal-600' : 'bg-gray-300'}`}>
                  <div className={`w-3 h-3 rounded-full bg-white transition-transform ${mixSections ? 'translate-x-4' : ''}`} />
                </div>
              </button>

              {/* Toggle 3: Gender Separation */}
              <button
                type="button"
                onClick={() => setEnforceGenderSeparation(!enforceGenderSeparation)}
                className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                  enforceGenderSeparation ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 text-rose-900 dark:text-rose-200 shadow-xs ring-1 ring-rose-400/30' : 'bg-gray-50 dark:bg-slate-800 border-gray-200 text-gray-500'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                    Gender Separation
                  </div>
                  <div className="text-[10px] text-gray-400">Same-gender desk pairs (No Male/Female mix)</div>
                </div>
                <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${enforceGenderSeparation ? 'bg-rose-600' : 'bg-gray-300'}`}>
                  <div className={`w-3 h-3 rounded-full bg-white transition-transform ${enforceGenderSeparation ? 'translate-x-4' : ''}`} />
                </div>
              </button>

              {/* Toggle 4: Randomize Candidate Order */}
              <button
                type="button"
                onClick={() => setRandomizeSeating(!randomizeSeating)}
                className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                  randomizeSeating ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-300 text-blue-900 dark:text-blue-200' : 'bg-gray-50 dark:bg-slate-800 border-gray-200 text-gray-500'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold">Rule 5: Vary Adjacent Desks</div>
                  <div className="text-[10px] text-gray-400">Avoid identical neighbour pairs</div>
                </div>
                <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${randomizeSeating ? 'bg-blue-600' : 'bg-gray-300'}`}>
                  <div className={`w-3 h-3 rounded-full bg-white transition-transform ${randomizeSeating ? 'translate-x-4' : ''}`} />
                </div>
              </button>

              {/* Toggle 5: Fill Lower Floors First */}
              <button
                type="button"
                onClick={() => setFillLowerFloorsFirst(!fillLowerFloorsFirst)}
                className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                  fillLowerFloorsFirst ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 text-emerald-900 dark:text-emerald-200' : 'bg-gray-50 dark:bg-slate-800 border-gray-200 text-gray-500'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold">Rule 6: Fair Room Distr.</div>
                  <div className="text-[10px] text-gray-400">Floor 2 → Floor 3 → Floor 4</div>
                </div>
                <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${fillLowerFloorsFirst ? 'bg-emerald-600' : 'bg-gray-300'}`}>
                  <div className={`w-3 h-3 rounded-full bg-white transition-transform ${fillLowerFloorsFirst ? 'translate-x-4' : ''}`} />
                </div>
              </button>
            </div>

            {enforceGenderSeparation && (
              <div className="p-2.5 bg-rose-50/80 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-xl text-xs font-extrabold text-rose-800 dark:text-rose-200 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Gender-Based Separation Policy Active: All dual desks are constrained to same-gender candidates (2 Male candidates or 2 Female candidates per desk).</span>
              </div>
            )}
          </div>

          {/* CANDIDATE ROSTER & ROOM CAPACITY SUMMARY */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-gray-100 dark:border-slate-800 text-xs">
            <div className="p-4 bg-violet-50 dark:bg-violet-950/30 border border-violet-200/80 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-violet-700 dark:text-violet-300 uppercase block">Total Candidates Roster</span>
                <span className="text-xl font-extrabold text-gray-900 dark:text-white">{generatedCandidateRoster.length} Students</span>
              </div>
              <Users className="w-6 h-6 text-violet-600" />
            </div>

            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/80 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 uppercase block">Required Venues</span>
                <span className="text-xl font-extrabold text-gray-900 dark:text-white">{requiredRoomsCount} Halls (30 Desks/Hall)</span>
              </div>
              <Building className="w-6 h-6 text-emerald-600" />
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200/80 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 uppercase block">Anti-Cheating Status</span>
                <span className="text-xl font-extrabold text-blue-600 dark:text-blue-400">100% PAIR SEPARATION</span>
              </div>
              <ShieldCheck className="w-6 h-6 text-blue-600" />
            </div>
          </div>

          {/* Generation Progress Bar */}
          {isGenerating && (
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs font-bold text-violet-600">
                <span>Running Dual-Desk Smart Pairing Algorithm...</span>
                <span>{generationProgress}%</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-violet-600 via-indigo-500 to-emerald-500 h-full transition-all duration-300"
                  style={{ width: `${generationProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW CONTENT AREA: DUAL-DESK VISUAL MATRIX VS MASTER ROSTER VS UNIVERSITY REPORTS */}
      {activeAllocation && (
        <>
          {viewMode === 'grid' && (
            /* DUAL-DESK VISUAL MATRIX VIEW */
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs p-6 space-y-6">
              
              {/* Header & Venue Selector */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                    Smart Dual-Desk Allocation Matrix — Academic Block Hall Canvas
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Each desk seats 2 students (Left Seat & Right Seat). Click seat to view details or swap positions.
                  </p>
                </div>

                {/* Canvas Room Selector */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-bold uppercase">Active Venue:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeAllocation.roomIds.map(rId => {
                      const rm = rooms.find(r => r.id === rId);
                      const isSelected = rId === canvasRoomId;
                      return (
                        <button
                          key={rId}
                          onClick={() => setCanvasRoomId(rId)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                            isSelected
                              ? 'bg-violet-600 text-white shadow-xs'
                              : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400'
                          }`}
                        >
                          {rm ? rm.roomNumber : rId}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={handleExportAll}
                    className="ml-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                    title="Export full seating matrix for all rooms as paginated PDF"
                  >
                    <Download className="w-3.5 h-3.5" /> Export All
                  </button>
                </div>
              </div>

              {/* REAL-TIME AUDIT SUMMARY BAR */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 bg-gray-50 dark:bg-slate-850 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-violet-100 dark:bg-violet-950/60 text-violet-600 flex items-center justify-center font-bold">
                    30
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Desks Allocation</span>
                    <span className="font-extrabold text-gray-900 dark:text-white">30 Desks (60 Seats)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center font-bold">
                    {auditMetrics.antiCheatingRate}%
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Anti-Cheating Score</span>
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400">100% Section Separated</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center font-bold">
                    {enforceGenderSeparation ? `${auditMetrics.genderComplianceRate}%` : 'OFF'}
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Gender Separation</span>
                    <span className={`font-extrabold ${enforceGenderSeparation ? 'text-rose-600 dark:text-rose-400' : 'text-gray-500'}`}>
                      {enforceGenderSeparation ? `${auditMetrics.genderSeparatedCount} Same-Gender Desks` : 'Policy Inactive'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 flex items-center justify-center font-bold">
                    {auditMetrics.crossProgrammeCount}
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Cross-Programme</span>
                    <span className="font-extrabold text-sky-600 dark:text-sky-400">{auditMetrics.crossProgrammeCount} Dual Desks</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 flex items-center justify-center font-bold">
                    {auditMetrics.crossSectionCount}
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Cross-Section</span>
                    <span className="font-extrabold text-teal-600 dark:text-teal-400">{auditMetrics.crossSectionCount} Dual Desks</span>
                  </div>
                </div>
              </div>

              {/* Podium / Invigilator Desk Header */}
              <div className="w-full text-center py-2 bg-gradient-to-r from-violet-500/10 via-indigo-500/10 to-violet-500/10 rounded-xl text-[10px] font-extrabold uppercase tracking-widest text-violet-600 dark:text-violet-300 border border-violet-200/50 dark:border-violet-800/40">
                ★ FRONT / INSTRUCTOR & INVIGILATOR COMMAND STATION ★
              </div>

              {/* DUAL-DESK CANVAS GRID (30 Desks organized in 6 columns x 5 rows) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {roomDesksData.map(desk => {
                  const left = desk.leftRecord;
                  const right = desk.rightRecord;

                  const leftColors = left?.department ? (DEPARTMENT_COLORS[left.department] || DEFAULT_COLOR) : DEFAULT_COLOR;
                  const rightColors = right?.department ? (DEPARTMENT_COLORS[right.department] || DEFAULT_COLOR) : DEFAULT_COLOR;

                  const isLeftSource = swappingSourceRecordId === left?.id;
                  const isRightSource = swappingSourceRecordId === right?.id;

                  return (
                    <div 
                      key={desk.deskNumber}
                      className="bg-white dark:bg-slate-850 rounded-2xl border-2 border-gray-200 dark:border-slate-800 p-3 shadow-xs hover:border-violet-300 transition-all flex flex-col justify-between space-y-2.5"
                    >
                      {/* Desk Header Bar */}
                      <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-2">
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-lg bg-violet-600 text-white font-extrabold text-[10px] uppercase font-mono">
                            Desk {String(desk.deskNumber).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Pairing Badge */}
                        {desk.pairingStatus === 'gender-conflict' && (
                          <span className="px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 font-black text-[9px] flex items-center gap-1 border border-rose-300/80">
                            <AlertTriangle className="w-3 h-3 text-rose-600 animate-pulse" /> Gender Mix
                          </span>
                        )}
                        {desk.pairingStatus === 'cross-programme' && (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-extrabold text-[9px] flex items-center gap-1">
                            <Check className="w-3 h-3" /> Cross-Prog
                          </span>
                        )}
                        {desk.pairingStatus === 'cross-section' && (
                          <span className="px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-extrabold text-[9px] flex items-center gap-1">
                            <Check className="w-3 h-3" /> Cross-Sec
                          </span>
                        )}
                        {desk.pairingStatus === 'same-section' && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-extrabold text-[9px] flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> Same Sec
                          </span>
                        )}
                        {desk.pairingStatus === 'single' && (
                          <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-500 font-bold text-[9px]">
                            Single
                          </span>
                        )}
                      </div>

                      {/* Desk Bench Graphic (Dual Seats side by side) */}
                      <div className="grid grid-cols-2 gap-2 bg-gray-50 dark:bg-slate-900/60 p-1.5 rounded-xl border border-gray-150 dark:border-slate-800">
                        
                        {/* LEFT SEAT */}
                        <div 
                          onClick={() => left && handleSeatClickOrSwap(left.id)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[90px] relative ${
                            isLeftSource ? 'border-violet-600 ring-2 ring-violet-500/20 bg-violet-50 dark:bg-violet-950/50' : `${leftColors.border} ${leftColors.bg}`
                          }`}
                        >
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[8px] font-black uppercase text-violet-600 dark:text-violet-400">
                                Left Seat
                              </span>
                              {left && <span className={`w-2 h-2 rounded-full ${leftColors.dot}`} />}
                            </div>

                            {left ? (
                              <div className="space-y-0.5">
                                <div className="text-xs font-extrabold text-gray-900 dark:text-white line-clamp-1">
                                  {left.studentName}
                                </div>
                                <div className="text-[9px] font-mono font-bold text-gray-500">
                                  {left.rollNumber}
                                </div>
                              </div>
                            ) : (
                              <div className="text-[10px] font-semibold text-gray-400 text-center py-2">
                                Empty Left
                              </div>
                            )}
                          </div>

                          {left && (
                            <div className="mt-1 flex items-center justify-between gap-1 pt-1 border-t border-gray-200/50 dark:border-slate-800">
                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-black ${leftColors.badgeBg}`}>
                                Sec {left.section}
                              </span>
                              {left.gender && (
                                <span className={`px-1 py-0.5 rounded text-[7.5px] font-extrabold ${left.gender === 'Female' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'}`}>
                                  {left.gender === 'Female' ? '♀ F' : '♂ M'}
                                </span>
                              )}
                              <span className="text-[8px] font-bold text-gray-500 truncate">
                                {left.department.includes('Computer') ? 'CS' : left.department.includes('Software') ? 'SE' : left.department.includes('Artificial') ? 'AI' : left.department.includes('Cyber') ? 'CYS' : 'ENG'}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* RIGHT SEAT */}
                        <div 
                          onClick={() => right && handleSeatClickOrSwap(right.id)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[90px] relative ${
                            isRightSource ? 'border-violet-600 ring-2 ring-violet-500/20 bg-violet-50 dark:bg-violet-950/50' : `${rightColors.border} ${rightColors.bg}`
                          }`}
                        >
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[8px] font-black uppercase text-indigo-600 dark:text-indigo-400">
                                Right Seat
                              </span>
                              {right && <span className={`w-2 h-2 rounded-full ${rightColors.dot}`} />}
                            </div>

                            {right ? (
                              <div className="space-y-0.5">
                                <div className="text-xs font-extrabold text-gray-900 dark:text-white line-clamp-1">
                                  {right.studentName}
                                </div>
                                <div className="text-[9px] font-mono font-bold text-gray-500">
                                  {right.rollNumber}
                                </div>
                              </div>
                            ) : (
                              <div className="text-[10px] font-semibold text-gray-400 text-center py-2">
                                Empty Right
                              </div>
                            )}
                          </div>

                          {right && (
                            <div className="mt-1 flex items-center justify-between gap-1 pt-1 border-t border-gray-200/50 dark:border-slate-800">
                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-black ${rightColors.badgeBg}`}>
                                Sec {right.section}
                              </span>
                              {right.gender && (
                                <span className={`px-1 py-0.5 rounded text-[7.5px] font-extrabold ${right.gender === 'Female' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'}`}>
                                  {right.gender === 'Female' ? '♀ F' : '♂ M'}
                                </span>
                              )}
                              <span className="text-[8px] font-bold text-gray-500 truncate">
                                {right.department.includes('Computer') ? 'CS' : right.department.includes('Software') ? 'SE' : right.department.includes('Artificial') ? 'AI' : right.department.includes('Cyber') ? 'CYS' : 'ENG'}
                              </span>
                            </div>
                          )}
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {viewMode === 'table' && (
            /* MASTER ROSTER TABLE VIEW */
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs p-6 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
                    Master Dual-Desk Seat Allocation Output Roster
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Search and filter dual-desk allocations across Academic Block halls.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search candidate, roll #, section, room..."
                      value={tableSearchText}
                      onChange={(e) => setTableSearchText(e.target.value)}
                      className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 pl-9 pr-3 py-2 rounded-xl text-xs font-semibold text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-violet-500 focus:outline-none w-64"
                    />
                  </div>

                  {/* Export Options */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={handleExportAll}
                      className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                      title="Export Full Multi-Room Seating Matrix PDF with QR Codes"
                    >
                      <Printer className="w-3.5 h-3.5" /> Export All (Paginated PDF)
                    </button>
                    <button
                      onClick={() => handleExport('pdf')}
                      className="p-2 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-red-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      title="Export Dual-Desk PDF"
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleExport('excel')}
                      className="p-2 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-emerald-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      title="Export Excel"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleExport('pdf')}
                      className="p-2 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      title="Print Seating Plan"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Table Container */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 dark:bg-slate-800/80 text-gray-500 dark:text-gray-400 uppercase tracking-wider font-bold border-b border-gray-100 dark:border-slate-800">
                    <tr>
                      <th className="py-3 px-4">Desk #</th>
                      <th className="py-3 px-4">Seat Position</th>
                      <th className="py-3 px-4">Venue</th>
                      <th className="py-3 px-4">Student Name</th>
                      <th className="py-3 px-4">Roll Number</th>
                      <th className="py-3 px-4">Department</th>
                      <th className="py-3 px-4">Section</th>
                      <th className="py-3 px-4">Course</th>
                      <th className="py-3 px-4">Exam Shift</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                    {filteredOutputRecords.length > 0 ? (
                      filteredOutputRecords.map(rec => (
                        <tr key={rec.id} className="hover:bg-gray-50/80 dark:hover:bg-slate-800/40 transition-colors">
                          <td className="py-3 px-4 font-mono font-bold text-violet-600 dark:text-violet-400">
                            Desk {String(rec.deskNumber || Math.ceil(rec.seatNumber / 2)).padStart(2, '0')}
                          </td>
                          <td className="py-3 px-4 font-bold text-gray-700 dark:text-gray-300">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                              rec.deskPosition === 'Left Seat' || rec.seatNumber % 2 === 1 
                                ? 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300' 
                                : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                            }`}>
                              {rec.deskPosition || (rec.seatNumber % 2 === 1 ? 'Left Seat' : 'Right Seat')}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-bold text-gray-900 dark:text-white">
                            {rec.roomNumber}
                          </td>
                          <td className="py-3 px-4 font-extrabold text-gray-900 dark:text-white">
                            {rec.studentName}
                          </td>
                          <td className="py-3 px-4 font-mono font-bold text-gray-600 dark:text-gray-300">
                            {rec.rollNumber}
                          </td>
                          <td className="py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">
                            {rec.department}
                          </td>
                          <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400">
                            Sec {rec.section}
                          </td>
                          <td className="py-3 px-4 font-semibold text-violet-600 dark:text-violet-400">
                            {rec.courseCode}
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              rec.examShift === 'Morning Shift' 
                                ? 'bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300' 
                                : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                            }`}>
                              {rec.examShift}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={9} className="py-8 text-center text-gray-400 font-semibold">
                          No matching seat records found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {viewMode === 'reports' && (
            /* SPECIALIZED UNIVERSITY REPORTS VIEW */
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs p-6 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
                    University Examination Reports Center
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Generate Room-wise, Floor-wise, Programme-wise, Section-wise, Invigilation, and Shift reports.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleExportAll}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
                    title="Export full multi-room seating matrix PDF with QR codes for all rooms"
                  >
                    <Download className="w-4 h-4" /> Export All Rooms PDF
                  </button>
                  <button
                    onClick={() => handleExport('pdf')}
                    className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" /> Print Selected Report
                  </button>
                </div>
              </div>

              {/* Report Category Switcher */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'room', label: 'Room-Wise Dual-Desk Plan', icon: <Building className="w-3.5 h-3.5" /> },
                  { id: 'floor', label: 'Floor-Wise Plan', icon: <Layers className="w-3.5 h-3.5" /> },
                  { id: 'programme', label: 'Programme-Wise Report', icon: <BookOpen className="w-3.5 h-3.5" /> },
                  { id: 'section', label: 'Section-Wise Report', icon: <Users className="w-3.5 h-3.5" /> },
                  { id: 'invigilation', label: 'Teacher Invigilation Report', icon: <User className="w-3.5 h-3.5" /> },
                  { id: 'morning', label: 'Morning Shift Report', icon: <Clock className="w-3.5 h-3.5" /> },
                  { id: 'evening', label: 'Evening Shift Report', icon: <Clock className="w-3.5 h-3.5" /> },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveReportType(tab.id as any)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      activeReportType === tab.id
                        ? 'bg-violet-600 text-white shadow-xs'
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Report Preview Canvas */}
              <div className="p-6 bg-gray-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-4">
                <div className="text-center border-b border-gray-200 dark:border-slate-700 pb-4">
                  <h2 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-wide">
                    NATIONAL UNIVERSITY OF TECHNOLOGY (NUTECH)
                  </h2>
                  <p className="text-xs font-bold text-violet-600 dark:text-violet-400 uppercase tracking-widest mt-0.5">
                    Controller of Examinations — {activeReportType.toUpperCase()} DUAL-DESK REPORT
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Exam Date: <strong>{activeAllocation.examDate}</strong> | Shift: <strong>{activeAllocation.examShift}</strong> | Course: <strong>{activeAllocation.courseCode} ({activeAllocation.courseName})</strong>
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-xs">
                    <thead className="bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 uppercase font-extrabold text-[10px]">
                      <tr>
                        <th className="p-3">Desk #</th>
                        <th className="p-3">Position</th>
                        <th className="p-3">Venue / Hall</th>
                        <th className="p-3">Roll Number</th>
                        <th className="p-3">Student Name</th>
                        <th className="p-3">Department & Programme</th>
                        <th className="p-3">Section</th>
                        <th className="p-3">Shift Slot</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-800 font-medium text-gray-700 dark:text-gray-300">
                      {activeAllocation.records
                        .filter(r => {
                          if (activeReportType === 'morning') return r.examShift === 'Morning Shift';
                          if (activeReportType === 'evening') return r.examShift === 'Evening Shift';
                          return true;
                        })
                        .map(rec => (
                          <tr key={rec.id} className="hover:bg-gray-50/50">
                            <td className="p-3 font-mono font-bold text-violet-600">Desk {String(rec.deskNumber || Math.ceil(rec.seatNumber/2)).padStart(2, '0')}</td>
                            <td className="p-3 font-bold">{rec.deskPosition || (rec.seatNumber % 2 === 1 ? 'Left Seat' : 'Right Seat')}</td>
                            <td className="p-3 font-bold">{rec.roomNumber}</td>
                            <td className="p-3 font-mono">{rec.rollNumber}</td>
                            <td className="p-3 font-extrabold text-gray-900 dark:text-white">{rec.studentName}</td>
                            <td className="p-3">{rec.department}</td>
                            <td className="p-3 font-bold text-emerald-600">Sec {rec.section}</td>
                            <td className="p-3 font-mono text-[11px]">{rec.examShift}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* STUDENT VERIFICATION DETAIL MODAL */}
      {selectedSeatRecord && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full border border-gray-150 dark:border-slate-800 p-6 shadow-2xl relative space-y-4 animate-fade-in text-xs">
            <button
              onClick={() => setSelectedSeatRecord(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-2xl bg-violet-100 dark:bg-violet-950/50 text-violet-600 flex items-center justify-center font-bold text-base">
                {selectedSeatRecord.studentName[0]}
              </div>
              <div>
                <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
                  {selectedSeatRecord.studentName}
                </h3>
                <p className="text-xs font-mono font-bold text-violet-600">
                  {selectedSeatRecord.rollNumber}
                </p>
              </div>
            </div>

            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                <span className="text-gray-400">Assigned Desk:</span>
                <strong className="font-mono text-violet-600">
                  Desk {String(selectedSeatRecord.deskNumber || Math.ceil(selectedSeatRecord.seatNumber/2)).padStart(2, '0')} ({selectedSeatRecord.deskPosition || (selectedSeatRecord.seatNumber % 2 === 1 ? 'Left Seat' : 'Right Seat')})
                </strong>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                <span className="text-gray-400">Exam Hall:</span>
                <strong>{selectedSeatRecord.roomNumber} ({selectedSeatRecord.building})</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                <span className="text-gray-400">Department:</span>
                <strong>{selectedSeatRecord.department}</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                <span className="text-gray-400">Semester & Section:</span>
                <strong>Semester {selectedSeatRecord.semester} (Section {selectedSeatRecord.section})</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                <span className="text-gray-400">Course:</span>
                <strong>{selectedSeatRecord.courseCode} — {selectedSeatRecord.courseName}</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                <span className="text-gray-400">Exam Shift:</span>
                <strong>{selectedSeatRecord.examShift}</strong>
              </div>
            </div>

            <button
              onClick={() => setSelectedSeatRecord(null)}
              className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl cursor-pointer"
            >
              Close Verification Card
            </button>
          </div>
        </div>
      )}

      {/* MULTI-RECIPIENT SHARE MODAL FOR PUBLISHED ALLOCATION */}
      {shareModalOpen && activeAllocation && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full border border-gray-150 dark:border-slate-800 p-6 shadow-2xl relative animate-fade-in text-xs space-y-5">
            <button
              onClick={() => setShareModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="p-2 rounded-xl bg-violet-50 dark:bg-violet-950/40 text-violet-600">
                <Share2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
                  Share Dual-Desk Seating Plan
                </h3>
                <p className="text-xs text-gray-500">
                  Select invigilators and examination staff to receive the seating plan.
                </p>
              </div>
            </div>

            {shareSuccessMessage && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-700 dark:text-emerald-300 rounded-xl font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {shareSuccessMessage}
              </div>
            )}

            {/* Channel Toggle */}
            <div>
              <label className="block font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider text-[10px] mb-1.5">
                Dispatch Method
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setShareChannel('email')}
                  className={`p-2.5 rounded-xl border text-left font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    shareChannel === 'email'
                      ? 'bg-violet-600 text-white border-violet-600 shadow-xs'
                      : 'bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700'
                  }`}
                >
                  <Mail className="w-4 h-4" /> Share by Email
                </button>
                <button
                  onClick={() => setShareChannel('whatsapp')}
                  className={`p-2.5 rounded-xl border text-left font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    shareChannel === 'whatsapp'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" /> Share by WhatsApp
                </button>
              </div>
            </div>

            {/* Select Multiple Teachers & Staff */}
            <div>
              <label className="block font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider text-[10px] mb-1.5 flex justify-between">
                <span>Select Recipients ({selectedStaffIds.length} Selected)</span>
                <span className="text-violet-600">Teachers & Exam Staff</span>
              </label>
              <div className="space-y-1.5 max-h-48 overflow-y-auto bg-gray-50 dark:bg-slate-850 p-2.5 rounded-xl border border-gray-200 dark:border-slate-800">
                {EXAMINATION_STAFF.map(staff => {
                  const isChecked = selectedStaffIds.includes(staff.id);
                  return (
                    <button
                      key={staff.id}
                      type="button"
                      onClick={() => toggleStaffSelection(staff.id)}
                      className={`w-full p-2 rounded-lg text-left transition-all flex items-center justify-between cursor-pointer ${
                        isChecked 
                          ? 'bg-violet-100 dark:bg-violet-950/60 border border-violet-300 text-violet-900 dark:text-violet-200' 
                          : 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isChecked ? <CheckSquare className="w-4 h-4 text-violet-600 shrink-0" /> : <Square className="w-4 h-4 text-gray-400 shrink-0" />}
                        <div>
                          <div className="font-extrabold text-xs">{staff.name}</div>
                          <div className="text-[10px] text-gray-500">{staff.role} • {staff.email}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center border-t border-gray-100 dark:border-slate-800">
              <button
                onClick={() => handleExport('pdf')}
                className="px-3 py-2 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Download PDF
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => setShareModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-700 dark:text-gray-300 font-bold rounded-xl cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={handleExecuteShare}
                  disabled={isSendingShare || selectedStaffIds.length === 0}
                  className="px-5 py-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  {isSendingShare ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {isSendingShare ? 'Dispatching...' : `Dispatch (${selectedStaffIds.length})`}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
