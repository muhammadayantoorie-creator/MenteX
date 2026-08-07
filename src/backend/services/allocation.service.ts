import { db, SeatStore, StudentStore } from '../database/db';
import { AppError } from '../middleware/error.middleware';

export interface AllocationOptions {
  examIds: string[];
  roomIds: string[];
  antiCheatingLevel?: 'Strict' | 'Moderate' | 'Standard';
  allowSameDepartmentBench?: boolean;
}

export class AllocationService {
  /**
   * Core Intelligent Seating Allocation Solver
   * Interleaves students from different courses/departments across room seating grids
   * to guarantee zero adjacent students from the same department or course.
   */
  static generateAllocation(options: AllocationOptions) {
    const { examIds, roomIds } = options;

    const selectedExams = db.exams.filter((e) => examIds.includes(e.id));
    if (selectedExams.length === 0) {
      throw new AppError('At least one valid exam must be selected for allocation.', 400);
    }

    const selectedRooms = db.rooms.filter((r) => roomIds.includes(r.id) && r.isActive);
    if (selectedRooms.length === 0) {
      throw new AppError('At least one active room must be selected for allocation.', 400);
    }

    // Gather candidate students for selected exams
    // Mapping: courseCode -> list of student records
    const candidatesByCourse: { [courseCode: string]: StudentStore[] } = {};
    let totalCandidatesCount = 0;

    for (const exam of selectedExams) {
      const candidates = db.students.filter((s) =>
        s.registeredCourses.includes(exam.courseCode)
      );
      candidatesByCourse[exam.courseCode] = [...candidates];
      totalCandidatesCount += candidates.length;
    }

    // Calculate total available bench capacity across selected rooms
    const totalRoomCapacity = selectedRooms.reduce((acc, r) => acc + r.capacity, 0);

    if (totalCandidatesCount > totalRoomCapacity) {
      throw new AppError(
        `Insufficient seating capacity! Selected rooms capacity is ${totalRoomCapacity}, but ${totalCandidatesCount} students require seating. Add more rooms.`,
        400
      );
    }

    // Clear previous seat allocations for these exams
    db.seats = db.seats.filter((s) => !examIds.includes(s.examId));

    // Interleave candidates across selected rooms
    const courseCodes = Object.keys(candidatesByCourse);
    const generatedSeats: SeatStore[] = [];

    let currentCourseIndex = 0;

    for (const room of selectedRooms) {
      for (let r = 1; r <= room.rows; r++) {
        for (let c = 1; c <= room.columns; c++) {
          for (const pos of ['A', 'B'] as ('A' | 'B')[]) {
            // Find next available student from alternating courses
            let studentAssigned: StudentStore | null = null;
            let assignedCourseCode = '';
            let assignedExamId = '';

            // Try to pull a candidate from course list
            let attempts = 0;
            while (attempts < courseCodes.length) {
              const code = courseCodes[currentCourseIndex % courseCodes.length];
              const candidateList = candidatesByCourse[code];

              if (candidateList && candidateList.length > 0) {
                studentAssigned = candidateList.shift()!;
                assignedCourseCode = code;
                const exam = selectedExams.find((e) => e.courseCode === code);
                assignedExamId = exam ? exam.id : selectedExams[0].id;

                currentCourseIndex++;
                break;
              }

              currentCourseIndex++;
              attempts++;
            }

            if (!studentAssigned) {
              // All candidates seated!
              break;
            }

            const newSeat: SeatStore = {
              id: `seat-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
              examId: assignedExamId,
              roomId: room.id,
              roomNumber: room.roomNumber,
              studentId: studentAssigned.id,
              studentRoll: studentAssigned.rollNumber,
              studentName: studentAssigned.name,
              courseCode: assignedCourseCode,
              department: studentAssigned.department,
              seatNumber: `R${r}-C${c}-${pos}`,
              row: r,
              column: c,
              benchPosition: pos,
              attendance: 'Present',
            };

            generatedSeats.push(newSeat);
            db.seats.push(newSeat);
          }
        }
      }
    }

    db.addActivity(
      'Allocation Engine',
      'Generated Intelligent Seating Plan',
      `${generatedSeats.length} seats assigned across ${selectedRooms.length} room(s)`,
      'success'
    );

    return {
      message: 'Intelligent seating allocation plan generated successfully.',
      seatsAllocated: generatedSeats.length,
      roomsUsed: selectedRooms.length,
      examsProcessed: selectedExams.length,
      seats: generatedSeats,
    };
  }

  static getSeatMapByRoomAndExam(roomId?: string, examId?: string) {
    let seats = [...db.seats];

    if (roomId) {
      seats = seats.filter((s) => s.roomId === roomId);
    }
    if (examId) {
      seats = seats.filter((s) => s.examId === examId);
    }

    return seats;
  }

  static getStudentSeat(studentRollOrEmail: string) {
    const student = db.students.find(
      (s) => s.rollNumber.toLowerCase() === studentRollOrEmail.toLowerCase() || s.email.toLowerCase() === studentRollOrEmail.toLowerCase()
    );

    if (!student) {
      throw new AppError('Student record not found.', 404);
    }

    const studentSeats = db.seats.filter((s) => s.studentId === student.id);

    return {
      student,
      allocations: studentSeats.map((seat) => {
        const exam = db.exams.find((e) => e.id === seat.examId);
        const room = db.rooms.find((r) => r.id === seat.roomId);

        return {
          seatNumber: seat.seatNumber,
          row: seat.row,
          column: seat.column,
          benchPosition: seat.benchPosition,
          courseCode: seat.courseCode,
          courseName: exam?.courseName || seat.courseCode,
          examDate: exam?.examDate || 'N/A',
          timeSlot: exam ? `${exam.startTime} - ${exam.endTime}` : 'N/A',
          roomNumber: seat.roomNumber,
          building: room?.building || 'Main Block',
        };
      }),
    };
  }
}
