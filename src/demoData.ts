import { Student, Teacher, Room, Exam, RecentActivity, TeacherDuty } from './types';

export const DEMO_STUDENTS: Student[] = [
  {
    id: 'demo-std-001',
    rollNumber: 'FA23-BSE-042',
    name: 'Muhammad Ahmad',
    faculty: 'Information Technology',
    department: 'Software Engineering',
    semester: 4,
    section: 'A',
    email: 'muhammad.ahmad@student.nutech.edu.pk',
    phone: '+92 300 0192831',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA23-BSE-042|SE-4A|ROOM:402|SEAT:C-04',
    batch: 'Fall 2023',
    registrationNumber: 'NUTECH-2023-SE-042'
  },
  {
    id: 'demo-std-002',
    rollNumber: 'FA23-BSE-105',
    name: 'Fatima Noor',
    faculty: 'Information Technology',
    department: 'Software Engineering',
    semester: 4,
    section: 'A',
    email: 'fatima.noor@student.nutech.edu.pk',
    phone: '+92 300 0129923',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA23-BSE-105|SE-4A|ROOM:402|SEAT:E-02',
    isDisabled: true,
    batch: 'Fall 2023',
    registrationNumber: 'NUTECH-2023-SE-105'
  },
  {
    id: 'demo-std-003',
    rollNumber: 'SP22-BCS-081',
    name: 'Muhammad Ali',
    faculty: 'Information Technology',
    department: 'Computer Science',
    semester: 6,
    section: 'B',
    email: 'muhammad.ali@student.nutech.edu.pk',
    phone: '+92 300 0148845',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:SP22-BCS-081|CS-6B|ROOM:402|SEAT:B-01',
    isLeftHanded: true,
    batch: 'Spring 2022',
    registrationNumber: 'NUTECH-2022-CS-081'
  },
  {
    id: 'demo-std-004',
    rollNumber: 'FA24-BAI-012',
    name: 'Ayesha Khan',
    faculty: 'Information Technology',
    department: 'Artificial Intelligence',
    semester: 2,
    section: 'A',
    email: 'ayesha.khan@student.nutech.edu.pk',
    phone: '+92 300 0184491',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA24-BAI-012|AI-2A|ROOM:402|SEAT:A-03',
    batch: 'Fall 2024',
    registrationNumber: 'NUTECH-2024-AI-012'
  },
  {
    id: 'demo-std-005',
    rollNumber: 'FA23-BCE-015',
    name: 'Muhammad Usman',
    faculty: 'Engineering',
    department: 'Civil Engineering',
    semester: 4,
    section: 'B',
    email: 'muhammad.usman@student.nutech.edu.pk',
    phone: '+92 300 0112244',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA23-BCE-015|CE-4B|ROOM:402|SEAT:D-08',
    batch: 'Fall 2023',
    registrationNumber: 'NUTECH-2023-CE-015'
  },
  {
    id: 'demo-std-006',
    rollNumber: 'FA23-BME-091',
    name: 'Abdul Rehman',
    faculty: 'Engineering',
    department: 'Mechanical Engineering',
    semester: 4,
    section: 'A',
    email: 'abdul.rehman@student.nutech.edu.pk',
    phone: '+92 300 0156677',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA23-BME-091|ME-4A|ROOM:402|SEAT:F-06',
    batch: 'Fall 2023',
    registrationNumber: 'NUTECH-2023-ME-091'
  },
  {
    id: 'demo-std-007',
    rollNumber: 'SP23-BEE-031',
    name: 'Maryam Fatima',
    faculty: 'Engineering',
    department: 'Electrical Engineering',
    semester: 5,
    section: 'A',
    email: 'maryam.fatima@student.nutech.edu.pk',
    phone: '+92 300 0177788',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:SP23-BEE-031|EE-5A|ROOM:301|SEAT:A-01',
    batch: 'Spring 2023',
    registrationNumber: 'NUTECH-2023-EE-031'
  },
  {
    id: 'demo-std-008',
    rollNumber: 'FA22-BCYS-009',
    name: 'Zainab Bibi',
    faculty: 'Information Technology',
    department: 'Cyber Security',
    semester: 6,
    section: 'A',
    email: 'zainab.bibi@student.nutech.edu.pk',
    phone: '+92 300 0133322',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120',
    qrCodeData: 'STUDENT:FA22-BCYS-009|CYS-6A|ROOM:501|SEAT:B-04',
    batch: 'Fall 2022',
    registrationNumber: 'NUTECH-2022-CYS-009'
  }
];

export const DEMO_TEACHERS: Teacher[] = [
  {
    id: 'demo-tch-001',
    name: 'Dr. Muhammad Asif',
    department: 'Software Engineering',
    email: 'muhammad.asif@nutech.edu.pk',
    phone: '+92 300 5551122',
    availability: 'Available',
    maxDuties: 5,
    assignedDuties: 2
  },
  {
    id: 'demo-tch-002',
    name: 'Prof. Sarah Khan',
    department: 'Computer Science',
    email: 'sarah.khan@nutech.edu.pk',
    phone: '+92 300 5552233',
    availability: 'Available',
    maxDuties: 4,
    assignedDuties: 3
  },
  {
    id: 'demo-tch-003',
    name: 'Engr. Hassan Raza',
    department: 'Electrical Engineering',
    email: 'hassan.raza@nutech.edu.pk',
    phone: '+92 300 5553344',
    availability: 'Available',
    maxDuties: 6,
    assignedDuties: 1
  },
  {
    id: 'demo-tch-004',
    name: 'Dr. Tariq Mahmood',
    department: 'Civil Engineering',
    email: 'tariq.mahmood@nutech.edu.pk',
    phone: '+92 300 5554455',
    availability: 'Busy',
    maxDuties: 5,
    assignedDuties: 5
  },
  {
    id: 'demo-tch-005',
    name: 'Dr. Sara Mahmood',
    department: 'Artificial Intelligence',
    email: 'sara.mahmood@nutech.edu.pk',
    phone: '+92 300 5555566',
    availability: 'Available',
    maxDuties: 4,
    assignedDuties: 2
  }
];

export const DEMO_ROOMS: Room[] = [
  {
    id: 'demo-rm-201',
    roomNumber: '201',
    building: 'Academic Block',
    floor: 2,
    capacity: 40,
    occupiedSeats: 38,
    status: 'Available'
  },
  {
    id: 'demo-rm-202',
    roomNumber: '202',
    building: 'Academic Block',
    floor: 2,
    capacity: 40,
    occupiedSeats: 20,
    status: 'Available'
  },
  {
    id: 'demo-rm-301',
    roomNumber: '301',
    building: 'Academic Block',
    floor: 3,
    capacity: 40,
    occupiedSeats: 35,
    status: 'Available'
  },
  {
    id: 'demo-rm-302',
    roomNumber: '302',
    building: 'Academic Block',
    floor: 3,
    capacity: 40,
    occupiedSeats: 40,
    status: 'Full'
  },
  {
    id: 'demo-rm-401',
    roomNumber: '401',
    building: 'Academic Block',
    floor: 4,
    capacity: 40,
    occupiedSeats: 32,
    status: 'Available'
  },
  {
    id: 'demo-rm-402',
    roomNumber: '402',
    building: 'Academic Block',
    floor: 4,
    capacity: 40,
    occupiedSeats: 40,
    status: 'Full'
  },
  {
    id: 'demo-rm-501',
    roomNumber: '501',
    building: 'Academic Block',
    floor: 5,
    capacity: 40,
    occupiedSeats: 25,
    status: 'Available'
  },
  {
    id: 'demo-rm-502',
    roomNumber: '502',
    building: 'Academic Block',
    floor: 5,
    capacity: 40,
    occupiedSeats: 38,
    status: 'Available'
  },
  {
    id: 'demo-rm-601',
    roomNumber: '601',
    building: 'Academic Block',
    floor: 6,
    capacity: 50,
    occupiedSeats: 45,
    status: 'Available'
  },
  {
    id: 'demo-rm-602',
    roomNumber: '602',
    building: 'Academic Block',
    floor: 6,
    capacity: 50,
    occupiedSeats: 0,
    status: 'Available'
  }
];

export const DEMO_EXAMS: Exam[] = [
  {
    id: 'demo-ex-001',
    faculty: 'Information Technology',
    department: 'Software Engineering',
    semester: 4,
    courseCode: 'SE-402',
    courseName: 'Software Requirement Engineering',
    date: '2026-07-28',
    time: '09:00 AM',
    duration: 180,
    studentsCount: 40
  },
  {
    id: 'demo-ex-002',
    faculty: 'Information Technology',
    department: 'Computer Science',
    semester: 6,
    courseCode: 'CS-301',
    courseName: 'Design & Analysis of Algorithms',
    date: '2026-07-28',
    time: '09:00 AM',
    duration: 180,
    studentsCount: 40
  },
  {
    id: 'demo-ex-003',
    faculty: 'Engineering',
    department: 'Electrical Engineering',
    semester: 5,
    courseCode: 'EE-201',
    courseName: 'Linear Circuit Analysis II',
    date: '2026-07-28',
    time: '02:00 PM',
    duration: 180,
    studentsCount: 35
  },
  {
    id: 'demo-ex-004',
    faculty: 'Information Technology',
    department: 'Artificial Intelligence',
    semester: 2,
    courseCode: 'AI-101',
    courseName: 'Introduction to Artificial Intelligence',
    date: '2026-07-29',
    time: '09:00 AM',
    duration: 180,
    studentsCount: 30
  }
];

export const DEMO_DUTIES: TeacherDuty[] = [
  {
    roomId: 'demo-rm-402',
    examId: 'demo-ex-001',
    primaryInvigilatorId: 'demo-tch-001',
    assistantInvigilatorId: 'demo-tch-002',
    warnings: []
  },
  {
    roomId: 'demo-rm-301',
    examId: 'demo-ex-003',
    primaryInvigilatorId: 'demo-tch-003',
    assistantInvigilatorId: 'demo-tch-005',
    warnings: []
  }
];

export const DEMO_ACTIVITIES: RecentActivity[] = [
  {
    id: 'demo-act-101',
    type: 'allocation',
    message: 'Demo Mode: Pre-populated verified seat allocations for Academic Block Floors 2-6.',
    timestamp: new Date().toISOString(),
    user: 'System Controller'
  },
  {
    id: 'demo-act-102',
    type: 'duty',
    message: 'Invigilator roster verified for Dr. Muhammad Asif and Prof. Sarah Khan in Room 402.',
    timestamp: new Date().toISOString(),
    user: 'CoE Secretariat'
  }
];
