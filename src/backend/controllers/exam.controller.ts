import { Request, Response, NextFunction } from 'express';
import { db, ExamStore } from '../database/db';
import { AppError } from '../middleware/error.middleware';

export class ExamController {
  static getAllExams(req: Request, res: Response) {
    const { department, status, date } = req.query;
    let exams = [...db.exams];

    if (department) {
      exams = exams.filter((e) => e.department.toLowerCase() === String(department).toLowerCase());
    }

    if (status) {
      exams = exams.filter((e) => e.status.toLowerCase() === String(status).toLowerCase());
    }

    if (date) {
      exams = exams.filter((e) => e.examDate === String(date));
    }

    res.status(200).json({
      success: true,
      count: exams.length,
      data: exams,
    });
  }

  static createExam(req: Request, res: Response, next: NextFunction) {
    try {
      const { courseCode, courseName, department, examDate, startTime, endTime } = req.body;

      const registeredCount = db.students.filter((s) =>
        s.registeredCourses.includes(courseCode)
      ).length;

      const newExam: ExamStore = {
        id: `ex-${Date.now()}`,
        courseCode,
        courseName,
        department,
        examDate,
        startTime,
        endTime,
        registeredCount: registeredCount > 0 ? registeredCount : 35,
        status: 'Scheduled',
      };

      db.exams.push(newExam);
      db.addActivity('Exam Controller', 'Scheduled New Exam', `${courseCode} (${examDate})`, 'info');

      res.status(201).json({
        success: true,
        message: 'Exam scheduled successfully.',
        data: newExam,
      });
    } catch (error) {
      next(error);
    }
  }

  static updateExamStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const exam = db.exams.find((e) => e.id === id);
      if (!exam) {
        throw new AppError('Exam not found.', 404);
      }

      exam.status = status;
      db.addActivity('Exam Controller', 'Updated Exam Status', `${exam.courseCode} -> ${status}`, 'info');

      res.status(200).json({
        success: true,
        message: 'Exam status updated.',
        data: exam,
      });
    } catch (error) {
      next(error);
    }
  }
}
