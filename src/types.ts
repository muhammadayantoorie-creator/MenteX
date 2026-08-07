export type FacultyType = 'Engineering' | 'Information Technology';

export interface Department {
  id: string;
  name: string;
  code: string;
  faculty: FacultyType;
}

export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  faculty: FacultyType;
  department: string; // e.g. 'Software Engineering'
  semester: number;
  section: string;
  email: string;
  phone: string;
  status: 'Active' | 'Suspended' | 'On Leave';
  avatarUrl?: string;
  registrationNumber?: string;
  batch?: string;
  qrCodeData?: string;
  isDisabled?: boolean;
  isLeftHanded?: boolean;
  gender?: 'Male' | 'Female';
}

export interface QRPayload {
  studentId: string;
  rollNumber: string;
  registrationNumber: string;
  studentName: string;
  faculty: FacultyType | string;
  department: string;
  semester: number | string;
  section: string;
  batch: string;
  examId: string;
  courseCode: string;
  courseName: string;
  examDate: string;
  examShift: string;
  roomNumber: string;
  seatNumber: string;
  issuedAt?: string;
  signature?: string;
}

export interface QRAttendanceRecord {
  id: string;
  studentId: string;
  rollNumber: string;
  registrationNumber: string;
  studentName: string;
  faculty: string;
  department: string;
  semester: string | number;
  section: string;
  batch: string;
  examId: string;
  courseCode: string;
  courseName: string;
  roomNumber: string;
  seatNumber: string;
  examDate: string;
  examShift: string;
  scannedAt: string;
  scannedBy: string;
  status: 'VERIFIED_PRESENT' | 'DUPLICATE_SCAN' | 'INVALID' | 'EXPIRED';
  notes?: string;
}

export interface Teacher {
  id: string;
  name: string;
  department: string;
  email: string;
  phone: string;
  availability: 'Available' | 'On Leave' | 'Busy';
  maxDuties: number;
  assignedDuties: number;
}

export interface Room {
  id: string;
  roomNumber: string;
  building: string;
  floor: number;
  capacity: number;
  occupiedSeats: number;
  status: 'Available' | 'Full' | 'Maintenance';
}

export interface Exam {
  id: string;
  faculty: FacultyType;
  department: string;
  semester: number;
  section?: string;
  courseCode: string;
  courseName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  duration: number; // in minutes
  studentsCount: number;
}

export interface Seat {
  seatNumber: string; // e.g., "A-01", "A-02"
  row: number; // 0-9
  col: number; // 0-5
  studentId?: string;
  studentName?: string;
  rollNumber?: string;
  department?: string;
  faculty?: FacultyType;
  semester?: number;
  section?: string;
  isDisabled?: boolean;
  isLeftHanded?: boolean;
  isReserved?: boolean;
  gender?: 'Male' | 'Female';
}

export interface SeatAllocationPlan {
  roomId: string;
  examId: string;
  seats: Seat[]; // size 60 (6 columns x 10 rows)
}

export interface TeacherDuty {
  roomId: string;
  examId: string;
  primaryInvigilatorId?: string;
  assistantInvigilatorId?: string;
  warnings?: string[];
}

export interface RecentActivity {
  id: string;
  type: 'allocation' | 'duty' | 'exam' | 'student' | 'setting';
  message: string;
  timestamp: string;
  user: string;
}

export type AppTheme = 'sunrise' | 'mint' | 'light' | 'dark';

export type ShiftType = 'Morning Shift' | 'Evening Shift';
export type AllocationStatus = 'Draft' | 'Locked' | 'Published';

export interface AllocatedSeatRecord {
  id: string;
  allocationId: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  registrationNumber: string;
  faculty: FacultyType;
  department: string;
  semester: number;
  batch: string;
  section: string;
  courseCode: string;
  courseName: string;
  examDate: string; // YYYY-MM-DD
  examShift: ShiftType;
  roomId: string;
  roomNumber: string;
  building: string;
  seatNumber: number; // 1 to 60
  seatLabel: string; // e.g. "Seat 01" or "Desk 01 (Left)"
  deskNumber?: number; // 1 to 30
  deskPosition?: 'Left Seat' | 'Right Seat';
  gender?: 'Male' | 'Female';
}

export interface SeatAllocationMaster {
  id: string;
  title: string;
  faculty: FacultyType | 'All';
  department: string;
  semester: number | 'All';
  batch: string;
  section: string;
  examDate: string;
  examShift: ShiftType;
  courseCode: string;
  courseName: string;
  roomIds: string[];
  totalStudents: number;
  allocatedStudentsCount: number;
  status: AllocationStatus;
  createdAt: string;
  updatedAt: string;
  records: AllocatedSeatRecord[];
}

export interface SystemSettings {
  universityName: string;
  academicYear: string;
  examSession: string;
  defaultRoomCapacity: number;
  emailSender: string;
  whatsappGateway: string;
  theme: AppTheme;
  allowSelfScheduleDownload: boolean;
}

export type FeedbackStatus = 'New' | 'Under Review' | 'Planned' | 'Resolved' | 'Closed';

export type BugCategory = 
  | 'UI Issue' 
  | 'Performance Issue' 
  | 'Login Problem' 
  | 'Seat Allocation Issue' 
  | 'Timetable Issue' 
  | 'QR Issue' 
  | 'Report Generation Issue' 
  | 'Notification Issue' 
  | 'Other';

export type BugSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface CategoryRatings {
  overallExperience: number;
  dashboardDesign: number;
  userInterface: number;
  easeOfNavigation: number;
  seatAllocationExperience: number;
  timetableModule: number;
  qrVerification: number;
  notifications: number;
  performanceAndSpeed: number;
  mobileDesktopExperience: number;
  accessibility: number;
  reliability: number;
  aiCopilot: number;
  reports: number;
  securityAndTrust: number;
}

export interface WrittenFeedback {
  likedMost: string;
  problemsFaced: string;
  featureNeedsImprovement: string;
  newFeatureRequested: string;
  additionalComments: string;
}

export interface BugReportDetail {
  isBugReport: boolean;
  bugCategory?: BugCategory;
  bugSeverity?: BugSeverity;
  bugDescription?: string;
  stepsToReproduce?: string;
  screenshotUrl?: string;
  screenshotName?: string;
}

export interface FeedbackRecord {
  id: string;
  userRole: 'Student' | 'Teacher' | 'Admin';
  userEmail: string;
  userName: string;
  department?: string;
  faculty?: string;
  submittedAt: string;
  ratings: CategoryRatings;
  averageRating: number;
  written: WrittenFeedback;
  bugReport: BugReportDetail;
  status: FeedbackStatus;
  adminNotes?: string;
  updatedAt?: string;
}

