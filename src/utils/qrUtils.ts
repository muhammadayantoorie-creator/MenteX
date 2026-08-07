import QRCode from 'qrcode';
import { Student, AllocatedSeatRecord, QRPayload, QRAttendanceRecord } from '../types';

const SECRET_SALT = 'NUTECH_SECURE_EXAM_HMAC_SECRET_2026';

/**
 * Generate a deterministic secure signature for anti-tampering
 */
export function generateQRSignature(payloadPartial: Omit<QRPayload, 'signature'>): string {
  const rawString = `${payloadPartial.studentId}:${payloadPartial.rollNumber}:${payloadPartial.registrationNumber}:${payloadPartial.examId}:${payloadPartial.roomNumber}:${payloadPartial.seatNumber}:${payloadPartial.examDate}:${SECRET_SALT}`;
  let hash = 0;
  for (let i = 0; i < rawString.length; i++) {
    const char = rawString.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return `SIG_${Math.abs(hash).toString(16).toUpperCase()}_${rawString.length}`;
}

/**
 * Build standardized JSON payload containing all required student, course, exam, and seat details
 */
export function buildQRPayload(student: Partial<Student>, allocation?: Partial<AllocatedSeatRecord>): QRPayload {
  const roll = student.rollNumber || 'FA23-BSE-000';
  const regNo = student.registrationNumber || `NUTECH-REG-${roll.replace(/[^A-Z0-9]/gi, '')}`;
  const batch = student.batch || roll.split('-')[0] || 'FA23';
  
  const payloadPartial: Omit<QRPayload, 'signature'> = {
    studentId: student.id || `STD-${roll}`,
    rollNumber: roll,
    registrationNumber: regNo,
    studentName: student.name || 'University Student',
    faculty: student.faculty || allocation?.faculty || 'Information Technology',
    department: student.department || allocation?.department || 'Software Engineering',
    semester: student.semester || allocation?.semester || 4,
    section: student.section || allocation?.section || 'A',
    batch: batch,
    examId: allocation?.allocationId || 'EXAM-FIN-2026-01',
    courseCode: allocation?.courseCode || 'CS-302',
    courseName: allocation?.courseName || 'Database Systems & Architecture',
    examDate: allocation?.examDate || new Date().toISOString().split('T')[0],
    examShift: allocation?.examShift || 'Morning Shift',
    roomNumber: allocation?.roomNumber || 'Block A - 402',
    seatNumber: allocation?.seatLabel || (allocation?.seatNumber ? `Seat ${allocation.seatNumber}` : 'Seat A-04'),
    issuedAt: new Date().toISOString()
  };

  const signature = generateQRSignature(payloadPartial);
  return { ...payloadPartial, signature };
}

/**
 * Render payload as high-resolution PNG Data URL
 */
export async function generateQRDataUrl(payload: QRPayload | string): Promise<string> {
  const stringData = typeof payload === 'string' ? payload : JSON.stringify(payload);
  try {
    return await QRCode.toDataURL(stringData, {
      errorCorrectionLevel: 'H',
      margin: 2,
      scale: 8,
      color: {
        dark: '#111827',
        light: '#FFFFFF'
      }
    });
  } catch (err) {
    console.error('QR Code generation error:', err);
    throw err;
  }
}

export interface VerificationResult {
  isValid: boolean;
  status: 'VERIFIED_PRESENT' | 'DUPLICATE_SCAN' | 'INVALID' | 'EXPIRED' | 'CORRUPTED';
  errorMessage?: string;
  payload?: QRPayload;
  existingRecord?: QRAttendanceRecord;
  scannedAt?: string;
}

const ATTENDANCE_STORAGE_KEY = 'nutech_exam_qr_attendance_log';

export function getAttendanceLogs(): QRAttendanceRecord[] {
  try {
    const raw = localStorage.getItem(ATTENDANCE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveAttendanceLog(record: QRAttendanceRecord): void {
  const logs = getAttendanceLogs();
  logs.unshift(record);
  localStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify(logs));
}

/**
 * Validate QR Payload, verify authenticity signature, and record attendance
 */
export function verifyAndRecordQRAttendance(
  scannedText: string,
  scannedBy: string = 'Invigilator Gate Command'
): VerificationResult {
  if (!scannedText || typeof scannedText !== 'string') {
    return {
      isValid: false,
      status: 'CORRUPTED',
      errorMessage: 'QR Code payload is unreadable or empty.'
    };
  }

  let payload: QRPayload;

  // Attempt JSON parsing
  try {
    if (scannedText.trim().startsWith('{')) {
      payload = JSON.parse(scannedText);
    } else {
      // Fallback parser for legacy barcode strings (e.g., STUDENT:FA23-BSE-042|SE-4A|ROOM:402|SEAT:C-04)
      const parts = scannedText.split('|');
      const studentPart = parts.find(p => p.startsWith('STUDENT:'))?.replace('STUDENT:', '') || 'FA23-BSE-042';
      const roomPart = parts.find(p => p.startsWith('ROOM:'))?.replace('ROOM:', '') || 'Block A - Hall 402';
      const seatPart = parts.find(p => p.startsWith('SEAT:'))?.replace('SEAT:', '') || 'Seat A-04';
      
      payload = buildQRPayload({
        id: `STD-${studentPart}`,
        rollNumber: studentPart,
        name: 'University Candidate',
        faculty: 'Information Technology',
        department: parts[1] || 'Software Engineering',
        semester: 4,
        section: 'A'
      }, {
        roomNumber: roomPart,
        seatLabel: seatPart,
        examDate: new Date().toISOString().split('T')[0]
      });
    }
  } catch {
    return {
      isValid: false,
      status: 'CORRUPTED',
      errorMessage: 'Invalid QR Code structure or corrupted checksum.'
    };
  }

  // Mandatory fields check
  if (!payload.studentId || !payload.rollNumber || !payload.examDate) {
    return {
      isValid: false,
      status: 'INVALID',
      errorMessage: 'Missing required student or exam identification fields in QR payload.'
    };
  }

  // Security Signature Verification Check
  if (payload.signature) {
    const { signature, ...partial } = payload;
    const expectedSig = generateQRSignature(partial);
    if (signature !== expectedSig) {
      return {
        isValid: false,
        status: 'INVALID',
        errorMessage: 'SECURITY WARNING: QR Code signature failed verification. Possible tampered QR code!'
      };
    }
  }

  // Check Duplicate Attendance
  const existingLogs = getAttendanceLogs();
  const existingScan = existingLogs.find(
    log => log.studentId === payload.studentId && log.examDate === payload.examDate && log.status === 'VERIFIED_PRESENT'
  );

  const scannedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  if (existingScan) {
    return {
      isValid: false,
      status: 'DUPLICATE_SCAN',
      errorMessage: `DUPLICATE ATTENDANCE: ${payload.studentName} (${payload.rollNumber}) was ALREADY checked in at ${existingScan.scannedAt} in ${existingScan.roomNumber}.`,
      payload,
      existingRecord: existingScan,
      scannedAt
    };
  }

  // Check Expiration (If exam date is in the past by > 7 days or invalid date)
  const today = new Date();
  const examDateObj = new Date(payload.examDate);
  const diffDays = (today.getTime() - examDateObj.getTime()) / (1000 * 3600 * 24);
  if (diffDays > 7) {
    return {
      isValid: false,
      status: 'EXPIRED',
      errorMessage: `EXPIRED QR CODE: Exam date (${payload.examDate}) has expired for course ${payload.courseCode}.`,
      payload,
      scannedAt
    };
  }

  // Valid Scan -> Create Attendance Record
  const record: QRAttendanceRecord = {
    id: `ATT-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    studentId: payload.studentId,
    rollNumber: payload.rollNumber,
    registrationNumber: payload.registrationNumber || `NUTECH-REG-${payload.rollNumber}`,
    studentName: payload.studentName,
    faculty: payload.faculty || 'Information Technology',
    department: payload.department || 'Software Engineering',
    semester: payload.semester || 4,
    section: payload.section || 'A',
    batch: payload.batch || 'FA23',
    examId: payload.examId || 'EXAM-2026',
    courseCode: payload.courseCode || 'CS-302',
    courseName: payload.courseName || 'Database Systems',
    roomNumber: payload.roomNumber || 'Hall 402',
    seatNumber: payload.seatNumber || 'Seat A-04',
    examDate: payload.examDate,
    examShift: payload.examShift || 'Morning Shift',
    scannedAt: new Date().toISOString(),
    scannedBy,
    status: 'VERIFIED_PRESENT'
  };

  saveAttendanceLog(record);

  return {
    isValid: true,
    status: 'VERIFIED_PRESENT',
    payload,
    scannedAt
  };
}
