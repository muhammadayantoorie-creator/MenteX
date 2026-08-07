import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';

export interface UserStore {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  role: 'Admin' | 'Teacher' | 'Student';
  createdAt: string;
}

export interface StudentStore {
  id: string;
  rollNumber: string;
  name: string;
  email: string;
  department: string;
  semester: number;
  section: string;
  registeredCourses: string[];
  fatherName?: string;
  phone?: string;
  faculty?: string;
  cgpa?: number;
  avatarUrl?: string;
  admitCardPublished?: boolean;
}

export interface AppealStore {
  id: string;
  studentId: string;
  studentRoll: string;
  studentName: string;
  type: 'Clash' | 'Relocation' | 'Special Assistance' | 'Other';
  subject: string;
  description: string;
  status: 'Pending' | 'In Review' | 'Approved' | 'Rejected';
  submittedAt: string;
  adminComments?: string;
}

export interface AnnouncementStore {
  id: string;
  title: string;
  content: string;
  category: 'Exam' | 'Venue' | 'Urgent' | 'General';
  targetDepartment?: string;
  createdAt: string;
  isUrgent: boolean;
}

export interface TeacherStore {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  phone: string;
  assignedDutiesCount: number;
}

export interface RoomStore {
  id: string;
  roomNumber: string;
  building: string;
  floor: number;
  rows: number;
  columns: number;
  benchCapacity: number;
  capacity: number;
  isActive: boolean;
}

export interface ExamStore {
  id: string;
  courseCode: string;
  courseName: string;
  department: string;
  examDate: string;
  startTime: string;
  endTime: string;
  registeredCount: number;
  status: 'Scheduled' | 'Ongoing' | 'Completed' | 'Cancelled';
}

export interface SeatStore {
  id: string;
  examId: string;
  roomId: string;
  roomNumber: string;
  studentId: string;
  studentRoll: string;
  studentName: string;
  courseCode: string;
  department: string;
  seatNumber: string;
  row: number;
  column: number;
  benchPosition: 'A' | 'B';
  attendance: 'Present' | 'Absent' | 'Excused';
}

export interface TeacherDutyStore {
  id: string;
  examId: string;
  examCode: string;
  teacherId: string;
  teacherName: string;
  roomId: string;
  roomNumber: string;
  role: string;
  dutyDate: string;
  slot: string;
}

export interface ActivityStore {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'danger';
}

export interface SystemSettingsStore {
  antiCheatingLevel: 'Strict' | 'Moderate' | 'Standard';
  seatGapPattern: 'Alternate Columns' | 'Alternate Benches' | 'Diagonal';
  allowSameDeptBench: boolean;
  notifyEmail: boolean;
  autoDutyDistribution: boolean;
}

class InMemoryDatabase {
  public users: UserStore[] = [];
  public students: StudentStore[] = [];
  public teachers: TeacherStore[] = [];
  public rooms: RoomStore[] = [];
  public exams: ExamStore[] = [];
  public seats: SeatStore[] = [];
  public duties: TeacherDutyStore[] = [];
  public activities: ActivityStore[] = [];
  public appeals: AppealStore[] = [];
  public announcements: AnnouncementStore[] = [];
  public settings: SystemSettingsStore = {
    antiCheatingLevel: 'Strict',
    seatGapPattern: 'Alternate Columns',
    allowSameDeptBench: false,
    notifyEmail: true,
    autoDutyDistribution: true,
  };

  private readonly databaseFile = path.join(process.cwd(), 'data', 'mentex-db.json');

  constructor() {
    if (!this.load()) {
      this.seedInitialData();
      this.persist();
    }
  }

  private load(): boolean {
    try {
      if (!fs.existsSync(this.databaseFile)) return false;
      const stored = JSON.parse(fs.readFileSync(this.databaseFile, 'utf8')) as Partial<InMemoryDatabase>;
      const collections = ['users', 'students', 'teachers', 'rooms', 'exams', 'seats', 'duties', 'activities', 'appeals', 'announcements'] as const;
      for (const collection of collections) {
        if (Array.isArray(stored[collection])) this[collection] = stored[collection] as never;
      }
      if (stored.settings && typeof stored.settings === 'object') {
        this.settings = { ...this.settings, ...stored.settings };
      }
      return true;
    } catch (error) {
      console.error('Unable to read persistent database; using seeded data.', error);
      return false;
    }
  }

  public persist() {
    const directory = path.dirname(this.databaseFile);
    fs.mkdirSync(directory, { recursive: true });
    const temporaryFile = `${this.databaseFile}.tmp`;
    const snapshot = {
      users: this.users,
      students: this.students,
      teachers: this.teachers,
      rooms: this.rooms,
      exams: this.exams,
      seats: this.seats,
      duties: this.duties,
      activities: this.activities,
      appeals: this.appeals,
      announcements: this.announcements,
      settings: this.settings,
    };
    fs.writeFileSync(temporaryFile, JSON.stringify(snapshot, null, 2), 'utf8');
    fs.renameSync(temporaryFile, this.databaseFile);
  }

  private seedInitialData() {
    // Default Admin User
    const defaultPassword = bcrypt.hashSync('admin123', 10);
    this.users.push(
      {
        id: 'u-1',
        email: 'registrar@university.edu',
        passwordHash: defaultPassword,
        name: 'Dr. Muhammad Asif (Registrar)',
        role: 'Admin',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'u-2',
        email: 'prof.faisal@university.edu.pk',
        passwordHash: defaultPassword,
        name: 'Prof. Faisal Ahmed',
        role: 'Teacher',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'u-3',
        email: 'muhammad.ahmad@student.university.edu.pk',
        passwordHash: defaultPassword,
        name: 'Muhammad Ahmad',
        role: 'Student',
        createdAt: new Date().toISOString(),
      }
    );

    // Initial Rooms
    this.rooms = [
      { id: 'r-101', roomNumber: 'Hall 101', building: 'Science Block', floor: 1, rows: 6, columns: 8, benchCapacity: 2, capacity: 96, isActive: true },
      { id: 'r-102', roomNumber: 'Hall 102', building: 'Science Block', floor: 1, rows: 6, columns: 6, benchCapacity: 2, capacity: 72, isActive: true },
      { id: 'r-201', roomNumber: 'Auditorium A', building: 'Main Academic Wing', floor: 2, rows: 10, columns: 12, benchCapacity: 2, capacity: 240, isActive: true },
      { id: 'r-305', roomNumber: 'Lab 305', building: 'CS Engineering Complex', floor: 3, rows: 5, columns: 6, benchCapacity: 2, capacity: 60, isActive: true },
    ];

    // Initial Departments & Courses
    this.students = [
      { id: 's-001', rollNumber: 'CS2024-001', name: 'Muhammad Ahmad', email: 'muhammad.ahmad@student.university.edu.pk', department: 'Computer Science', semester: 6, section: 'A', registeredCourses: ['CS301', 'CS302'], fatherName: 'S. A. Khan', phone: '+92-300-1122334', faculty: 'Faculty of Computing & IT', cgpa: 3.78, admitCardPublished: true },
      { id: 's-002', rollNumber: 'CS2024-002', name: 'Muhammad Ali', email: 'muhammad.ali@student.university.edu.pk', department: 'Computer Science', semester: 6, section: 'A', registeredCourses: ['CS301', 'CS302'], fatherName: 'M. Ali Khan', phone: '+92-300-2233445', faculty: 'Faculty of Computing & IT', cgpa: 3.52, admitCardPublished: true },
      { id: 's-003', rollNumber: 'EE2024-012', name: 'Fatima Noor', email: 'fatima.noor@student.university.edu.pk', department: 'Electrical Engineering', semester: 4, section: 'B', registeredCourses: ['EE201'], fatherName: 'Dr. Noor Muhammad', phone: '+92-300-3344556', faculty: 'Faculty of Electrical Engineering', cgpa: 3.89, admitCardPublished: true },
      { id: 's-004', rollNumber: 'ME2024-008', name: 'Muhammad Usman', email: 'muhammad.usman@student.university.edu.pk', department: 'Mechanical Engineering', semester: 6, section: 'A', registeredCourses: ['ME305'], fatherName: 'Usman Ghani', phone: '+92-300-4455667', faculty: 'Faculty of Mechanical Engineering', cgpa: 3.40, admitCardPublished: true },
      { id: 's-005', rollNumber: 'CS2024-005', name: 'Ayesha Khan', email: 'ayesha.khan@student.university.edu.pk', department: 'Computer Science', semester: 6, section: 'B', registeredCourses: ['CS301'], fatherName: 'Tariq Khan', phone: '+92-300-5566778', faculty: 'Faculty of Computing & IT', cgpa: 3.91, admitCardPublished: true },
      { id: 's-006', rollNumber: 'EE2024-019', name: 'Abdul Rehman', email: 'abdul.rehman@student.university.edu.pk', department: 'Electrical Engineering', semester: 4, section: 'B', registeredCourses: ['EE201'], fatherName: 'Rehman Malik', phone: '+92-300-6677889', faculty: 'Faculty of Electrical Engineering', cgpa: 3.25, admitCardPublished: true },
      { id: 's-007', rollNumber: 'CE2024-003', name: 'Maryam Fatima', email: 'maryam.fatima@student.university.edu.pk', department: 'Civil Engineering', semester: 2, section: 'A', registeredCourses: ['CE101'], fatherName: 'Fatima Shah', phone: '+92-300-7788990', faculty: 'Faculty of Civil Engineering', cgpa: 3.65, admitCardPublished: true },
      { id: 's-008', rollNumber: 'CS2024-011', name: 'Muhammad Hamza', email: 'muhammad.hamza@student.university.edu.pk', department: 'Computer Science', semester: 6, section: 'A', registeredCourses: ['CS301'], fatherName: 'Hamza Sharif', phone: '+92-300-8899001', faculty: 'Faculty of Computing & IT', cgpa: 3.48, admitCardPublished: true },
    ];

    // Initial Teachers
    this.teachers = [
      { id: 't-101', employeeId: 'FAC-001', name: 'Prof. Faisal Ahmed', email: 'prof.faisal@university.edu.pk', department: 'Computer Science', designation: 'Senior Professor', phone: '+92-300-0192', assignedDutiesCount: 3 },
      { id: 't-102', employeeId: 'FAC-002', name: 'Dr. Fatima Zahra', email: 'dr.fatimazahra@university.edu.pk', department: 'Electrical Engineering', designation: 'Associate Professor', phone: '+92-300-0193', assignedDutiesCount: 2 },
      { id: 't-103', employeeId: 'FAC-003', name: 'Dr. Muhammad Asif', email: 'dr.asif@university.edu.pk', department: 'Computer Science', designation: 'Professor', phone: '+92-300-0194', assignedDutiesCount: 4 },
      { id: 't-104', employeeId: 'FAC-004', name: 'Prof. Maryam Khan', email: 'prof.maryam@university.edu.pk', department: 'Mathematics', designation: 'Assistant Professor', phone: '+92-300-0195', assignedDutiesCount: 1 },
    ];

    // Initial Exams
    this.exams = [
      { id: 'ex-101', courseCode: 'CS301', courseName: 'Database Management Systems', department: 'Computer Science', examDate: '2026-08-10', startTime: '09:30', endTime: '12:30', registeredCount: 45, status: 'Scheduled' },
      { id: 'ex-102', courseCode: 'EE201', courseName: 'Circuit Analysis & Signals', department: 'Electrical Engineering', examDate: '2026-08-10', startTime: '09:30', endTime: '12:30', registeredCount: 38, status: 'Scheduled' },
      { id: 'ex-103', courseCode: 'ME305', courseName: 'Thermodynamics & Heat Transfer', department: 'Mechanical Engineering', examDate: '2026-08-11', startTime: '14:00', endTime: '17:00', registeredCount: 30, status: 'Scheduled' },
      { id: 'ex-104', courseCode: 'CS302', courseName: 'Operating Systems Architecture', department: 'Computer Science', examDate: '2026-08-12', startTime: '09:30', endTime: '12:30', registeredCount: 50, status: 'Scheduled' },
    ];

    // Initial Teacher Duties
    this.duties = [
      { id: 'd-1', examId: 'ex-101', examCode: 'CS301', teacherId: 't-101', teacherName: 'Prof. Faisal Ahmed', roomId: 'r-101', roomNumber: 'Hall 101', role: 'Chief Invigilator', dutyDate: '2026-08-10', slot: '09:30 - 12:30' },
      { id: 'd-2', examId: 'ex-102', examCode: 'EE201', teacherId: 't-102', teacherName: 'Dr. Fatima Zahra', roomId: 'r-101', roomNumber: 'Hall 101', role: 'Invigilator', dutyDate: '2026-08-10', slot: '09:30 - 12:30' },
    ];

    // Pre-allocate initial seats
    this.seats = [
      { id: 'seat-1', examId: 'ex-101', roomId: 'r-101', roomNumber: 'Hall 101', studentId: 's-001', studentRoll: 'CS2024-001', studentName: 'Muhammad Ahmad', courseCode: 'CS301', department: 'Computer Science', seatNumber: 'R1-C1-A', row: 1, column: 1, benchPosition: 'A', attendance: 'Present' },
      { id: 'seat-2', examId: 'ex-102', roomId: 'r-101', roomNumber: 'Hall 101', studentId: 's-003', studentRoll: 'EE2024-012', studentName: 'Fatima Noor', courseCode: 'EE201', department: 'Electrical Engineering', seatNumber: 'R1-C1-B', row: 1, column: 1, benchPosition: 'B', attendance: 'Present' },
      { id: 'seat-3', examId: 'ex-101', roomId: 'r-101', roomNumber: 'Hall 101', studentId: 's-002', studentRoll: 'CS2024-002', studentName: 'Muhammad Ali', courseCode: 'CS301', department: 'Computer Science', seatNumber: 'R1-C2-A', row: 1, column: 2, benchPosition: 'A', attendance: 'Present' },
      { id: 'seat-4', examId: 'ex-102', roomId: 'r-101', roomNumber: 'Hall 101', studentId: 's-006', studentRoll: 'EE2024-019', studentName: 'Abdul Rehman', courseCode: 'EE201', department: 'Electrical Engineering', seatNumber: 'R1-C2-B', row: 1, column: 2, benchPosition: 'B', attendance: 'Present' },
    ];

    // Activities
    this.activities = [
      { id: 'act-1', user: 'Registrar System', action: 'Generated Seating Plan', target: 'Hall 101 - CS301 vs EE201', timestamp: new Date(Date.now() - 3600000).toISOString(), type: 'success' },
      { id: 'act-2', user: 'Admin', action: 'Assigned Invigilators', target: 'Prof. Faisal Ahmed -> Hall 101', timestamp: new Date(Date.now() - 7200000).toISOString(), type: 'info' },
      { id: 'act-3', user: 'Exam Controller', action: 'Added Exam Schedule', target: 'CS302 Operating Systems', timestamp: new Date(Date.now() - 86400000).toISOString(), type: 'info' },
    ];
  }

  public addActivity(user: string, action: string, target: string, type: ActivityStore['type'] = 'info') {
    this.activities.unshift({
      id: `act-${Date.now()}`,
      user,
      action,
      target,
      timestamp: new Date().toISOString(),
      type,
    });
    if (this.activities.length > 50) {
      this.activities.pop();
    }
    this.persist();
  }
}

export const db = new InMemoryDatabase();
export default db;
