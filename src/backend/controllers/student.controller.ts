import { Request, Response, NextFunction } from 'express';
import { db, StudentStore } from '../database/db';
import { AppError } from '../middleware/error.middleware';

export class StudentController {
  static getAllStudents(req: Request, res: Response) {
    const { search, department, semester } = req.query;
    let students = [...db.students];

    if (search) {
      const q = String(search).toLowerCase();
      students = students.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.rollNumber.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q)
      );
    }

    if (department) {
      students = students.filter((s) => s.department.toLowerCase() === String(department).toLowerCase());
    }

    if (semester) {
      students = students.filter((s) => s.semester === Number(semester));
    }

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  }

  static createStudent(req: Request, res: Response, next: NextFunction) {
    try {
      const { rollNumber, name, email, department, semester, section, registeredCourses } = req.body;

      const existing = db.students.find(
        (s) => s.rollNumber.toLowerCase() === rollNumber.toLowerCase() || s.email.toLowerCase() === email.toLowerCase()
      );

      if (existing) {
        throw new AppError('Student with this Roll Number or Email already exists.', 400);
      }

      const newStudent: StudentStore = {
        id: `s-${Date.now()}`,
        rollNumber,
        name,
        email,
        department,
        semester: Number(semester),
        section: section || 'A',
        registeredCourses: Array.isArray(registeredCourses) ? registeredCourses : [registeredCourses],
      };

      db.students.push(newStudent);
      db.addActivity('Admin', 'Added Student', `${name} (${rollNumber})`, 'info');

      res.status(201).json({
        success: true,
        message: 'Student added successfully.',
        data: newStudent,
      });
    } catch (error) {
      next(error);
    }
  }

  static updateStudent(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const index = db.students.findIndex((s) => s.id === id);

      if (index === -1) {
        throw new AppError('Student record not found.', 404);
      }

      db.students[index] = {
        ...db.students[index],
        ...req.body,
        id: db.students[index].id,
        semester: req.body.semester === undefined ? db.students[index].semester : Number(req.body.semester),
      };
      db.addActivity('Admin', 'Updated Student', `${db.students[index].name} (${db.students[index].rollNumber})`, 'info');

      res.status(200).json({
        success: true,
        message: 'Student record updated successfully.',
        data: db.students[index],
      });
    } catch (error) {
      next(error);
    }
  }

  static deleteStudent(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const index = db.students.findIndex((s) => s.id === id);

      if (index === -1) {
        throw new AppError('Student record not found.', 404);
      }

      const removed = db.students.splice(index, 1)[0];
      db.addActivity('Admin', 'Deleted Student', `${removed.name} (${removed.rollNumber})`, 'danger');

      res.status(200).json({
        success: true,
        message: 'Student record deleted successfully.',
      });
    } catch (error) {
      next(error);
    }
  }
}
