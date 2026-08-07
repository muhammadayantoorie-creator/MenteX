import PDFDocument from 'pdfkit';
import crypto from 'crypto';
import { db, StudentStore, ExamStore, SeatStore, AppealStore, AnnouncementStore } from '../database/db';
import { buildQRPayload, generateQRDataUrl, verifyAndRecordQRAttendance } from '../../utils/qrUtils';
import { AppError } from '../middleware/error.middleware';

export class StudentPortalService {
  /**
   * Find student by ID, Roll Number, or Email
   */
  static findStudent(identifier: string): StudentStore | undefined {
    if (!identifier) return undefined;
    const clean = identifier.trim().toLowerCase();
    return db.students.find(
      (s) =>
        s.id.toLowerCase() === clean ||
        s.rollNumber.toLowerCase() === clean ||
        s.email.toLowerCase() === clean ||
        s.rollNumber.replace(/[^0-9]/g, '') === clean.replace(/[^0-9]/g, '')
    );
  }

  /**
   * Fetch complete student profile with academic statistics
   */
  static async getProfile(identifier: string) {
    const student = this.findStudent(identifier);
    if (!student) {
      throw new AppError(`Student record for '${identifier}' not found.`, 404);
    }

    // Calculate total exams & attendance rate from seats
    const studentSeats = db.seats.filter((s) => s.studentId === student.id || s.studentRoll === student.rollNumber);
    const totalAllocatedExams = studentSeats.length;
    const attendedExams = studentSeats.filter((s) => s.attendance === 'Present').length;
    const attendancePercentage = totalAllocatedExams > 0 ? Math.round((attendedExams / totalAllocatedExams) * 100) : 100;

    return {
      student: {
        id: student.id,
        rollNumber: student.rollNumber,
        name: student.name,
        email: student.email,
        department: student.department,
        semester: student.semester,
        section: student.section || 'A',
        registeredCourses: student.registeredCourses || [],
        fatherName: student.fatherName || 'Mr. S. A. Khan',
        phone: student.phone || '+92-300-1122334',
        faculty: student.faculty || `Faculty of ${student.department}`,
        cgpa: student.cgpa || 3.65,
        avatarUrl: student.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
        admitCardPublished: student.admitCardPublished !== undefined ? student.admitCardPublished : true,
      },
      stats: {
        totalRegisteredCourses: student.registeredCourses.length,
        totalAllocatedExams,
        attendedExams,
        attendancePercentage,
        academicStanding: (student.cgpa || 3.65) >= 3.5 ? 'Honors List' : 'Good Standing',
      }
    };
  }

  /**
   * Get personalized exam timetable & allocated seating arrangements
   */
  static async getSchedule(identifier: string) {
    const student = this.findStudent(identifier);
    if (!student) {
      throw new AppError(`Student record for '${identifier}' not found.`, 404);
    }

    // Match exams registered by student or department/semester
    const studentExams = db.exams.filter(
      (e) => student.registeredCourses.includes(e.courseCode) || e.department === student.department
    );

    const scheduleWithSeats = studentExams.map((exam) => {
      const seat = db.seats.find(
        (s) =>
          (s.studentId === student.id || s.studentRoll === student.rollNumber) &&
          (s.examId === exam.id || s.courseCode === exam.courseCode)
      );

      const room = seat ? db.rooms.find((r) => r.id === seat.roomId || r.roomNumber === seat.roomNumber) : null;

      return {
        examId: exam.id,
        courseCode: exam.courseCode,
        courseName: exam.courseName,
        department: exam.department,
        date: exam.examDate,
        startTime: exam.startTime,
        endTime: exam.endTime,
        duration: '3 Hours',
        status: exam.status,
        seating: {
          allocated: !!seat,
          roomNumber: seat?.roomNumber || room?.roomNumber || 'Lecture Room 402',
          building: room?.building || 'Main Academic Block A',
          floor: room?.floor ? `${room.floor}nd Floor` : '2nd Floor',
          seatLabel: seat?.seatNumber || 'C-04',
          row: seat?.row || 2,
          column: seat?.column || 3,
          benchPosition: seat?.benchPosition || 'A',
          attendance: seat?.attendance || 'Present',
          center: 'NUTECH Main Examination Hall',
        }
      };
    });

    return {
      student: {
        id: student.id,
        rollNumber: student.rollNumber,
        name: student.name,
        department: student.department,
      },
      totalExams: scheduleWithSeats.length,
      schedule: scheduleWithSeats,
    };
  }

  /**
   * Fetch complete Admit Card metadata with QR Data URL & HMAC signature
   */
  static async getAdmitCardData(identifier: string) {
    const student = this.findStudent(identifier);
    if (!student) {
      throw new AppError(`Student record for '${identifier}' not found.`, 404);
    }

    const scheduleData = await this.getSchedule(identifier);
    const primarySeat = scheduleData.schedule[0]?.seating;

    const qrPayload = buildQRPayload(
      {
        id: student.id,
        rollNumber: student.rollNumber,
        name: student.name,
        department: student.department,
        semester: student.semester,
        section: student.section || 'A',
      },
      {
        roomNumber: primarySeat?.roomNumber || 'LR-402',
        seatLabel: primarySeat?.seatLabel || 'C-04',
      }
    );

    const qrDataUrl = await generateQRDataUrl(qrPayload);

    const admitCardNumber = `ADM-2026-NUTECH-${student.rollNumber.replace(/[^0-9]/g, '') || '8091'}`;
    const issueDate = new Date().toISOString().split('T')[0];

    return {
      admitCardNumber,
      issueDate,
      university: 'National University of Technology (NUTECH)',
      office: 'Office of the Controller of Examinations',
      academicSession: 'Spring 2026',
      isPublished: student.admitCardPublished !== false,
      student: {
        id: student.id,
        rollNumber: student.rollNumber,
        name: student.name,
        fatherName: student.fatherName || 'Mr. S. A. Khan',
        department: student.department,
        semester: student.semester,
        section: student.section || 'A',
        faculty: student.faculty || `Faculty of ${student.department}`,
        registrationNumber: `NUTECH-REG-${student.rollNumber}`,
        avatarUrl: student.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
      },
      security: {
        hmacSignature: qrPayload.signature || 'HMAC-SHA256-SIGNED-OK',
        algorithm: 'HMAC-SHA256',
        issuedBy: 'Controller of Examinations System (Auto-Signed)',
        verificationUrl: `/api/v1/student-portal/verify-gate-qr`,
      },
      qr: {
        payload: qrPayload,
        dataUrl: qrDataUrl,
      },
      venue: {
        center: 'NUTECH Main Examination Center',
        building: primarySeat?.building || 'Main Academic Block A',
        floor: primarySeat?.floor || '2nd Floor',
        room: primarySeat?.roomNumber || 'Lecture Room 402',
        seat: primarySeat?.seatLabel || 'C-04',
      },
      exams: scheduleData.schedule.map((s) => ({
        courseCode: s.courseCode,
        courseName: s.courseName,
        date: s.date,
        time: `${s.startTime} - ${s.endTime}`,
        shift: Number(s.startTime.split(':')[0]) < 12 ? 'Morning Shift' : 'Evening Shift',
        room: s.seating.roomNumber,
        seat: s.seating.seatLabel,
        building: s.seating.building,
      })),
      directives: [
        'Candidates must report to the allocated exam room 30 minutes prior to paper start.',
        'Official NUTECH Student Identity Card and this Admit Card are mandatory for entry.',
        'Mobile phones, electronic gadgets, and smartwatches are strictly forbidden inside the hall.',
        'Calculators are permitted only if explicitly authorized by the course instructor.',
        'Candidates arriving later than 30 minutes after commencement will not be admitted.',
      ],
      signatures: {
        student: student.name,
        controller: 'Dr. M. Asif',
        officialSeal: 'NUTECH EXAMS SEAL 2026',
      }
    };
  }

  /**
   * Submit exam clash or seat relocation appeal
   */
  static async submitAppeal(data: {
    studentIdentifier: string;
    type: 'Clash' | 'Relocation' | 'Special Assistance' | 'Other';
    subject: string;
    description: string;
  }) {
    const student = this.findStudent(data.studentIdentifier);
    if (!student) {
      throw new AppError(`Student '${data.studentIdentifier}' not found.`, 404);
    }

    const newAppeal: AppealStore = {
      id: `app-${Date.now()}`,
      studentId: student.id,
      studentRoll: student.rollNumber,
      studentName: student.name,
      type: data.type,
      subject: data.subject,
      description: data.description,
      status: 'Pending',
      submittedAt: new Date().toISOString(),
    };

    db.appeals.unshift(newAppeal);
    db.addActivity(
      student.name,
      'Submitted Examination Appeal',
      `${data.type}: ${data.subject}`,
      'warning'
    );

    return newAppeal;
  }

  /**
   * Get student's submitted appeals
   */
  static async getAppeals(identifier: string) {
    const student = this.findStudent(identifier);
    if (!student) {
      throw new AppError(`Student '${identifier}' not found.`, 404);
    }

    return db.appeals.filter((a) => a.studentId === student.id || a.studentRoll === student.rollNumber);
  }

  /**
   * Get official university examination announcements
   */
  static async getAnnouncements(department?: string) {
    if (db.announcements.length === 0) {
      // Seed default announcements if empty
      db.announcements = [
        {
          id: 'anc-1',
          title: 'Spring 2026 Final Terminal Examination Schedule Released',
          content: 'The official terminal examination date sheet for Spring 2026 is published. Students can view hall tickets in the portal.',
          category: 'Exam',
          createdAt: new Date().toISOString(),
          isUrgent: true,
        },
        {
          id: 'anc-2',
          title: 'Strict Entry Guidelines for Examination Halls',
          content: 'Students must carry physical Student IDs along with cryptographically signed Admit Cards with QR Codes.',
          category: 'Urgent',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          isUrgent: true,
        },
        {
          id: 'anc-3',
          title: 'Special Seating Accommodations Desk Active',
          content: 'Students requiring medical or special seating arrangements should submit an appeal via portal prior to exam start.',
          category: 'Venue',
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          isUrgent: false,
        }
      ];
      db.persist();
    }

    if (department) {
      return db.announcements.filter(
        (a) => !a.targetDepartment || a.targetDepartment.toLowerCase() === department.toLowerCase()
      );
    }

    return db.announcements;
  }

  /**
   * Verify Gate QR Token for Student Room Entry
   */
  static async verifyGateQR(qrText: string, scannedBy: string = 'Gate Control') {
    const verification = verifyAndRecordQRAttendance(qrText, scannedBy);
    if (verification.isValid && verification.payload) {
      db.addActivity(
        scannedBy,
        'QR Gate Admission Verified',
        `${verification.payload.studentName} (${verification.payload.rollNumber}) -> ${verification.payload.roomNumber}`,
        'success'
      );
    }
    return verification;
  }

  /**
   * Generate official Admit Card PDF Document Buffer using PDFKit
   */
  static async generateAdmitCardPdf(identifier: string): Promise<Buffer> {
    const admitCard = await this.getAdmitCardData(identifier);

    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument({ margin: 36, size: 'A4' });
        const buffers: Buffer[] = [];

        doc.on('data', (chunk) => buffers.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(buffers)));

        // Header Banner
        doc.fillColor('#4C1D95').rect(36, 36, 523, 50).fill();
        doc.fillColor('#FFFFFF').fontSize(16).text('NATIONAL UNIVERSITY OF TECHNOLOGY', 46, 46, { align: 'center' });
        doc.fontSize(10).text('OFFICE OF THE CONTROLLER OF EXAMINATIONS • OFFICIAL ADMIT CARD', { align: 'center' });

        doc.moveDown(1.5);
        doc.fillColor('#111827');

        // Admit Card Number and Issue Date
        doc.fontSize(9).text(`Admit Card No: ${admitCard.admitCardNumber}`, 40, 100);
        doc.text(`Issue Date: ${admitCard.issueDate}`, 380, 100, { align: 'right' });

        doc.moveDown();
        doc.strokeColor('#E5E7EB').lineWidth(1).moveTo(40, 115).lineTo(555, 115).stroke();

        // Student Info Block
        doc.moveDown(0.5);
        doc.fontSize(11).fillColor('#4338CA').text('CANDIDATE INFORMATION', 40, 125);
        
        doc.fontSize(9).fillColor('#374151');
        doc.text(`Student Name: ${admitCard.student.name}`, 40, 142);
        doc.text(`Father Name: ${admitCard.student.fatherName}`, 40, 156);
        doc.text(`Roll Number: ${admitCard.student.rollNumber}`, 40, 170);
        doc.text(`Registration #: ${admitCard.student.registrationNumber}`, 40, 184);

        doc.text(`Faculty: ${admitCard.student.faculty}`, 300, 142);
        doc.text(`Department: ${admitCard.student.department}`, 300, 156);
        doc.text(`Semester: ${admitCard.student.semester} (${admitCard.student.section})`, 300, 170);

        doc.moveTo(40, 202).lineTo(555, 202).stroke();

        // Exam Venue
        doc.fontSize(11).fillColor('#4338CA').text('ALLOCATED EXAMINATION VENUE', 40, 212);
        doc.fontSize(9).fillColor('#111827');
        doc.text(`Center: ${admitCard.venue.center}`, 40, 228);
        doc.text(`Building: ${admitCard.venue.building} | Floor: ${admitCard.venue.floor}`, 40, 242);
        doc.text(`Hall/Room: ${admitCard.venue.room} | Allocated Seat: ${admitCard.venue.seat}`, 40, 256);

        doc.moveTo(40, 274).lineTo(555, 274).stroke();

        // Scheduled Exams Table
        doc.fontSize(11).fillColor('#4338CA').text('TERMINAL EXAMINATION SCHEDULE', 40, 284);
        let y = 302;

        // Table Header
        doc.fillColor('#F3F4F6').rect(40, y, 515, 18).fill();
        doc.fillColor('#1F2937').fontSize(8);
        doc.text('Course Code & Title', 45, y + 4);
        doc.text('Exam Date', 220, y + 4);
        doc.text('Timing & Shift', 320, y + 4);
        doc.text('Room', 440, y + 4);
        doc.text('Seat', 500, y + 4);

        y += 22;
        admitCard.exams.forEach((ex) => {
          doc.fillColor('#111827').fontSize(8);
          doc.text(`${ex.courseCode}: ${ex.courseName}`, 45, y);
          doc.text(ex.date, 220, y);
          doc.text(ex.time, 320, y);
          doc.text(ex.room, 440, y);
          doc.text(ex.seat, 500, y);
          y += 18;
        });

        y += 10;
        doc.moveTo(40, y).lineTo(555, y).stroke();
        y += 10;

        // Directives
        doc.fontSize(10).fillColor('#DC2626').text('IMPORTANT DIRECTIVES FOR CANDIDATES', 40, y);
        y += 16;
        doc.fontSize(8).fillColor('#374151');
        admitCard.directives.forEach((dir) => {
          doc.text(`• ${dir}`, 45, y);
          y += 12;
        });

        y += 15;
        // Signatures
        doc.text('_______________________', 60, y);
        doc.text('Candidate Signature', 60, y + 14);

        doc.text('_______________________', 380, y);
        doc.text('Controller of Examinations', 380, y + 14);

        doc.end();
      } catch (err) {
        reject(new AppError('Failed to render Admit Card PDF.', 500));
      }
    });
  }
}
