import { db, TeacherDutyStore } from '../database/db';
import { AppError } from '../middleware/error.middleware';

export class DutyService {
  static autoDistributeDuties() {
    const scheduledExams = db.exams.filter((e) => e.status === 'Scheduled');
    if (scheduledExams.length === 0) {
      throw new AppError('No scheduled exams available for duty allocation.', 400);
    }

    const availableTeachers = [...db.teachers];
    if (availableTeachers.length === 0) {
      throw new AppError('No faculty/teachers available in the system.', 400);
    }

    const activeRooms = db.rooms.filter((r) => r.isActive);
    if (activeRooms.length === 0) {
      throw new AppError('No active examination halls available.', 400);
    }

    let assignedCount = 0;
    let teacherIndex = 0;

    for (const exam of scheduledExams) {
      // Find rooms assigned for this exam in seating allocation
      const examSeats = db.seats.filter((s) => s.examId === exam.id);
      const roomIdsUsed = Array.from(new Set(examSeats.map((s) => s.roomId)));

      const targetRooms = roomIdsUsed.length > 0
        ? activeRooms.filter((r) => roomIdsUsed.includes(r.id))
        : [activeRooms[0]];

      for (const room of targetRooms) {
        // Check if duty already assigned for this exam and room
        const existingDuty = db.duties.find(
          (d) => d.examId === exam.id && d.roomId === room.id
        );

        if (!existingDuty) {
          const teacher = availableTeachers[teacherIndex % availableTeachers.length];
          teacherIndex++;

          const newDuty: TeacherDutyStore = {
            id: `d-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            examId: exam.id,
            examCode: exam.courseCode,
            teacherId: teacher.id,
            teacherName: teacher.name,
            roomId: room.id,
            roomNumber: room.roomNumber,
            role: 'Invigilator',
            dutyDate: exam.examDate,
            slot: `${exam.startTime} - ${exam.endTime}`,
          };

          db.duties.push(newDuty);
          teacher.assignedDutiesCount += 1;
          assignedCount++;
        }
      }
    }

    db.addActivity(
      'Duty Engine',
      'Auto-Assigned Invigilator Duties',
      `${assignedCount} invigilator duties created across faculty`,
      'info'
    );

    return {
      message: 'Invigilator duties automatically assigned.',
      dutiesCreated: assignedCount,
      totalDuties: db.duties.length,
    };
  }

  static getTeacherDuties(teacherEmailOrId: string) {
    const teacher = db.teachers.find(
      (t) => t.id === teacherEmailOrId || t.email.toLowerCase() === teacherEmailOrId.toLowerCase()
    );

    if (!teacher) {
      throw new AppError('Teacher record not found.', 404);
    }

    const duties = db.duties.filter((d) => d.teacherId === teacher.id);
    return {
      teacher,
      duties,
    };
  }
}
