import { Department, Student, Teacher, Room, Exam, RecentActivity, SystemSettings, Seat, SeatAllocationPlan, TeacherDuty, FacultyType } from './types';

export const DEPARTMENTS: Department[] = [
  // Engineering Sub-departments
  { id: 'eng-civil', name: 'Civil Engineering', code: 'CE', faculty: 'Engineering' },
  { id: 'eng-mech', name: 'Mechanical Engineering', code: 'ME', faculty: 'Engineering' },
  { id: 'eng-elec', name: 'Electrical Engineering', code: 'EE', faculty: 'Engineering' },
  { id: 'eng-eltr', name: 'Electronic Engineering', code: 'ECE', faculty: 'Engineering' },
  { id: 'eng-chem', name: 'Chemical Engineering', code: 'CH', faculty: 'Engineering' },
  { id: 'eng-ind', name: 'Industrial Engineering', code: 'IE', faculty: 'Engineering' },
  { id: 'eng-mechtr', name: 'Mechatronics Engineering', code: 'MTE', faculty: 'Engineering' },
  { id: 'eng-aero', name: 'Aerospace Engineering', code: 'AE', faculty: 'Engineering' },

  // IT Sub-departments
  { id: 'it-cs', name: 'Computer Science', code: 'CS', faculty: 'Information Technology' },
  { id: 'it-se', name: 'Software Engineering', code: 'SE', faculty: 'Information Technology' },
  { id: 'it-ai', name: 'Artificial Intelligence', code: 'AI', faculty: 'Information Technology' },
  { id: 'it-cyber', name: 'Cyber Security', code: 'CYS', faculty: 'Information Technology' },
  { id: 'it-tech', name: 'Information Technology', code: 'IT', faculty: 'Information Technology' },
  { id: 'it-ds', name: 'Data Science', code: 'DS', faculty: 'Information Technology' },
  { id: 'it-comp-eng', name: 'Computer Engineering', code: 'CPE', faculty: 'Information Technology' },
  { id: 'it-net', name: 'Computer Networks', code: 'NET', faculty: 'Information Technology' },
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-001',
    rollNumber: 'FA23-BSE-042',
    name: 'Muhammad Ahmad',
    faculty: 'Information Technology',
    department: 'Software Engineering',
    semester: 4,
    section: 'A',
    email: 'muhammad.ahmad@student.university.edu.pk',
    phone: '+92 300 0192831',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA23-BSE-042|SE-4A|ROOM:402|SEAT:C-04'
  },
  {
    id: 'std-002',
    rollNumber: 'FA23-BSE-105',
    name: 'Fatima Noor',
    faculty: 'Information Technology',
    department: 'Software Engineering',
    semester: 4,
    section: 'A',
    email: 'fatima.noor@student.university.edu.pk',
    phone: '+92 300 0129923',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA23-BSE-105|SE-4A|ROOM:402|SEAT:E-02',
    isDisabled: true
  },
  {
    id: 'std-003',
    rollNumber: 'SP22-BCS-081',
    name: 'Muhammad Ali',
    faculty: 'Information Technology',
    department: 'Computer Science',
    semester: 6,
    section: 'B',
    email: 'muhammad.ali@student.university.edu.pk',
    phone: '+92 300 0148845',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:SP22-BCS-081|CS-6B|ROOM:402|SEAT:B-01',
    isLeftHanded: true
  },
  {
    id: 'std-004',
    rollNumber: 'FA24-BAI-012',
    name: 'Ayesha Khan',
    faculty: 'Information Technology',
    department: 'Artificial Intelligence',
    semester: 2,
    section: 'A',
    email: 'ayesha.khan@student.university.edu.pk',
    phone: '+92 300 0184491',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA24-BAI-012|AI-2A|ROOM:402|SEAT:A-03'
  },
  {
    id: 'std-005',
    rollNumber: 'FA23-BCE-015',
    name: 'Muhammad Usman',
    faculty: 'Engineering',
    department: 'Civil Engineering',
    semester: 4,
    section: 'B',
    email: 'muhammad.usman@student.university.edu.pk',
    phone: '+92 300 0112244',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA23-BCE-015|CE-4B|ROOM:402|SEAT:D-08'
  },
  {
    id: 'std-006',
    rollNumber: 'FA23-BME-091',
    name: 'Abdul Rehman',
    faculty: 'Engineering',
    department: 'Mechanical Engineering',
    semester: 4,
    section: 'A',
    email: 'abdul.rehman@student.university.edu.pk',
    phone: '+92 300 0156677',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA23-BME-091|ME-4A|ROOM:402|SEAT:F-06'
  },
  {
    id: 'std-007',
    rollNumber: 'SP23-BEE-031',
    name: 'Maryam Fatima',
    faculty: 'Engineering',
    department: 'Electrical Engineering',
    semester: 5,
    section: 'A',
    email: 'maryam.fatima@student.university.edu.pk',
    phone: '+92 300 0161188',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:SP23-BEE-031|EE-5A|ROOM:402|SEAT:A-05'
  },
  {
    id: 'std-008',
    rollNumber: 'FA23-BCYS-055',
    name: 'Muhammad Hamza',
    faculty: 'Information Technology',
    department: 'Cyber Security',
    semester: 4,
    section: 'B',
    email: 'muhammad.hamza@student.university.edu.pk',
    phone: '+92 300 0173399',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA23-BCYS-055|CYS-4B|ROOM:402|SEAT:B-03'
  },
  {
    id: 'std-009',
    rollNumber: 'FA22-BTE-009',
    name: 'Zainab Ali',
    faculty: 'Engineering',
    department: 'Mechatronics Engineering',
    semester: 6,
    section: 'A',
    email: 'zainab.ali@student.university.edu.pk',
    phone: '+92 300 0199900',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA22-BTE-009|MTE-6A|ROOM:402|SEAT:C-08'
  },
  {
    id: 'std-010',
    rollNumber: 'FA24-BDS-074',
    name: 'Ahmed Raza',
    faculty: 'Information Technology',
    department: 'Data Science',
    semester: 2,
    section: 'B',
    email: 'ahmed.raza@student.university.edu.pk',
    phone: '+92 300 0118844',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA24-BDS-074|DS-2B|ROOM:402|SEAT:D-02'
  }
];

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: 'tch-001',
    name: 'Dr. Muhammad Asif',
    department: 'Computer Science',
    email: 'dr.asif@university.edu.pk',
    phone: '+92 300 0198800',
    availability: 'Available',
    maxDuties: 6,
    assignedDuties: 2
  },
  {
    id: 'tch-002',
    name: 'Prof. Maryam Khan',
    department: 'Software Engineering',
    email: 'prof.maryam@university.edu.pk',
    phone: '+92 300 0194411',
    availability: 'Available',
    maxDuties: 5,
    assignedDuties: 1
  },
  {
    id: 'tch-003',
    name: 'Dr. Ahmed Raza',
    department: 'Electrical Engineering',
    email: 'dr.ahmedraza@university.edu.pk',
    phone: '+92 300 0183322',
    availability: 'Available',
    maxDuties: 4,
    assignedDuties: 3
  },
  {
    id: 'tch-004',
    name: 'Dr. Fatima Zahra',
    department: 'Artificial Intelligence',
    email: 'dr.fatimazahra@university.edu.pk',
    phone: '+92 300 0177744',
    availability: 'Available',
    maxDuties: 6,
    assignedDuties: 4
  },
  {
    id: 'tch-005',
    name: 'Prof. Faisal Ahmed',
    department: 'Chemical Engineering',
    email: 'prof.faisal@university.edu.pk',
    phone: '+92 300 0129988',
    availability: 'On Leave',
    maxDuties: 4,
    assignedDuties: 0
  },
  {
    id: 'tch-006',
    name: 'Dr. Khalid Mehmood',
    department: 'Aerospace Engineering',
    email: 'dr.khalid@university.edu.pk',
    phone: '+92 300 0145566',
    availability: 'Available',
    maxDuties: 5,
    assignedDuties: 1
  }
];

export const INITIAL_ROOMS: Room[] = [
  {
    id: 'rm-201',
    roomNumber: 'Room 201',
    building: 'Academic Block',
    floor: 2,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-202',
    roomNumber: 'Room 202',
    building: 'Academic Block',
    floor: 2,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-203',
    roomNumber: 'Room 203',
    building: 'Academic Block',
    floor: 2,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-301',
    roomNumber: 'Room 301',
    building: 'Academic Block',
    floor: 3,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-302',
    roomNumber: 'Room 302',
    building: 'Academic Block',
    floor: 3,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-303',
    roomNumber: 'Room 303',
    building: 'Academic Block',
    floor: 3,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-401',
    roomNumber: 'Room 401',
    building: 'Academic Block',
    floor: 4,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-402',
    roomNumber: 'Room 402',
    building: 'Academic Block',
    floor: 4,
    capacity: 60,
    occupiedSeats: 12,
    status: 'Available'
  },
  {
    id: 'rm-403',
    roomNumber: 'Room 403',
    building: 'Academic Block',
    floor: 4,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-501',
    roomNumber: 'Room 501',
    building: 'Academic Block',
    floor: 5,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-502',
    roomNumber: 'Room 502',
    building: 'Academic Block',
    floor: 5,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-503',
    roomNumber: 'Room 503',
    building: 'Academic Block',
    floor: 5,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-601',
    roomNumber: 'Room 601',
    building: 'Academic Block',
    floor: 6,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-602',
    roomNumber: 'Room 602',
    building: 'Academic Block',
    floor: 6,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-603',
    roomNumber: 'Room 603',
    building: 'Academic Block',
    floor: 6,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  },
  {
    id: 'rm-hall-a',
    roomNumber: 'Main Auditorium Hall A',
    building: 'Academic Block',
    floor: 2,
    capacity: 300,
    occupiedSeats: 255,
    status: 'Available'
  },
  {
    id: 'rm-101',
    roomNumber: 'Classroom 101',
    building: 'Academic Block',
    floor: 2,
    capacity: 60,
    occupiedSeats: 0,
    status: 'Available'
  }
];

export const INITIAL_EXAMS: Exam[] = [
  {
    id: 'ex-001',
    faculty: 'Information Technology',
    department: 'Software Engineering',
    semester: 4,
    section: 'A',
    courseCode: 'SE-214',
    courseName: 'Software Architecture & Design',
    date: '2026-07-24',
    time: '09:00',
    duration: 180,
    studentsCount: 120
  },
  {
    id: 'ex-002',
    faculty: 'Information Technology',
    department: 'Computer Science',
    semester: 6,
    section: 'B',
    courseCode: 'CS-302',
    courseName: 'Artificial Intelligence & Neural Networks',
    date: '2026-07-24',
    time: '13:30',
    duration: 150,
    studentsCount: 95
  },
  {
    id: 'ex-003',
    faculty: 'Engineering',
    department: 'Electrical Engineering',
    semester: 4,
    section: 'A',
    courseCode: 'EE-205',
    courseName: 'Digital Signal Processing',
    date: '2026-07-25',
    time: '09:00',
    duration: 180,
    studentsCount: 85
  },
  {
    id: 'ex-004',
    faculty: 'Engineering',
    department: 'Mechanical Engineering',
    semester: 2,
    section: 'C',
    courseCode: 'ME-112',
    courseName: 'Thermodynamics & Fluid Dynamics',
    date: '2026-07-26',
    time: '10:00',
    duration: 120,
    studentsCount: 110
  }
];

export const INITIAL_ACTIVITIES: RecentActivity[] = [
  {
    id: 'act-001',
    type: 'allocation',
    message: 'Generated seat allocation for SE-214 exam in Room 402 with department blending',
    timestamp: '2026-07-17T14:30:00Z',
    user: 'Registrar Admin'
  },
  {
    id: 'act-002',
    type: 'duty',
    message: 'Assigned Dr. Muhammad Asif as invigilator for Lecture Room 402',
    timestamp: '2026-07-17T12:15:00Z',
    user: 'Registrar Admin'
  },
  {
    id: 'act-003',
    type: 'exam',
    message: 'Created new exam entry: Digital Signal Processing (EE-205)',
    timestamp: '2026-07-16T10:00:00Z',
    user: 'Controller of Exams'
  },
  {
    id: 'act-004',
    type: 'setting',
    message: 'Updated default Academic Year to 2025-2026 (Summer)',
    timestamp: '2026-07-15T16:45:00Z',
    user: 'Super Administrator'
  }
];

export const DEFAULT_SETTINGS: SystemSettings = {
  universityName: 'National University of Technology (NUTECH)',
  academicYear: '2025-2026 (Summer)',
  examSession: 'Final Terminal Examination',
  defaultRoomCapacity: 60,
  emailSender: 'registrar@nutech.edu.pk',
  whatsappGateway: '+65 9123 4567',
  theme: 'light',
  allowSelfScheduleDownload: true
};

// Generates a mock seating grid representing 6x10 seating with blended departments
export function generateInitialSeating(roomId: string, examId: string): Seat[] {
  const seats: Seat[] = [];
  const departmentsMock = ['Software Engineering', 'Computer Science', 'Civil Engineering', 'Mechanical Engineering', 'Artificial Intelligence', 'Electrical Engineering'];
  const rollPrefixes = ['FA23-BSE', 'SP22-BCS', 'FA23-BCE', 'FA23-BME', 'FA24-BAI', 'SP23-BEE'];
  const names = [
    'Muhammad Ahmad', 'Fatima Noor', 'Muhammad Ali', 'Ayesha Khan', 'Muhammad Usman', 'Maryam Fatima', 'Abdul Rehman', 'Zainab Ali', 'Muhammad Hamza', 'Iqra Fatima',
    'Ahmed Raza', 'Hafsa Ahmed', 'Muhammad Hassan', 'Maham Khan', 'Muhammad Bilal', 'Laiba Noor', 'Muhammad Ahsan', 'Hira Malik', 'Muhammad Talha', 'Noor Fatima',
    'Muhammad Zain', 'Saad Ahmed', 'Abdul Basit', 'Daniyal Khan', 'Abdul Hadi', 'Huzaifa Ahmed', 'Ali Haider', 'Taha Khan', 'Umar Farooq', 'Shahzaib Khan',
    'Syeda Unsa', 'Mubashir Hassan', 'Hamza Tariq', 'Usman Ghani', 'Bilal Tanveer', 'Sanaullah', 'Bakhtawar', 'Anum Jahangir', 'Khadija Tul Kubra', 'Sumaira Yasmeen',
    'Areesha Tariq', 'Zunaira Asif', 'Saba Parvez', 'Nimra Khalid', 'Sidra Tul Muntaha', 'Kinza Hashmi', 'Eman Fatima', 'Dua Zahra', 'Rumaisa Ali', 'Hooria Batool',
    'Manahil Imran', 'Minahil Shahid', 'Bisma Noreen', 'Areeba Fatima', 'Syeda Aliza', 'Aleena Farooq', 'Fiza Batool', 'Amna Bibi', 'Momina Ashraf', 'Syed Zain'
  ];

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 6; col++) {
      const seatIndex = row * 6 + col;
      const seatNumber = `${String.fromCharCode(65 + col)}-${String(row + 1).padStart(2, '0')}`;
      
      // Let's populate 12 seats to match occupiedSeats: 12 in room-402, and mock all seats if they request generation
      // For the initial view, we fill the first 12 seats with alternating departments to satisfy matching adjacent rule:
      const shouldOccupy = seatIndex < 12;
      
      if (shouldOccupy) {
        // Blending pattern: alternate departments based on index
        const deptIdx = (row + col) % departmentsMock.length;
        const dept = departmentsMock[deptIdx];
        const faculty: FacultyType = dept.includes('Engineering') ? 'Engineering' : 'Information Technology';
        const name = names[seatIndex % names.length];
        const roll = `${rollPrefixes[deptIdx]}-${String(100 + seatIndex).padStart(3, '0')}`;
        
        seats.push({
          seatNumber,
          row,
          col,
          studentId: `mock-std-${seatIndex}`,
          studentName: name,
          rollNumber: roll,
          department: dept,
          faculty
        });
      } else {
        seats.push({
          seatNumber,
          row,
          col
        });
      }
    }
  }
  return seats;
}

export const INITIAL_SEAT_ALLOCATION_PLANS: SeatAllocationPlan[] = [
  {
    roomId: 'rm-402',
    examId: 'ex-001',
    seats: generateInitialSeating('rm-402', 'ex-001')
  }
];

export const INITIAL_TEACHER_DUTIES: TeacherDuty[] = [
  {
    roomId: 'rm-402',
    examId: 'ex-001',
    primaryInvigilatorId: 'tch-001',
    assistantInvigilatorId: 'tch-002',
    warnings: []
  },
  {
    roomId: 'rm-hall-a',
    examId: 'ex-002',
    primaryInvigilatorId: 'tch-003',
    assistantInvigilatorId: 'tch-004',
    warnings: ['Dr. Ahmed Raza has consecutive duties']
  }
];
