import { Request, Response, NextFunction } from 'express';
import { db, TeacherStore } from '../database/db';
import { AppError } from '../middleware/error.middleware';

export class TeacherController {
  static getAllTeachers(req: Request, res: Response) {
    const { department, search } = req.query;
    let teachers = [...db.teachers];

    if (search) {
      const q = String(search).toLowerCase();
      teachers = teachers.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.employeeId.toLowerCase().includes(q) ||
          t.email.toLowerCase().includes(q)
      );
    }

    if (department) {
      teachers = teachers.filter((t) => t.department.toLowerCase() === String(department).toLowerCase());
    }

    res.status(200).json({
      success: true,
      count: teachers.length,
      data: teachers,
    });
  }

  static createTeacher(req: Request, res: Response, next: NextFunction) {
    try {
      const { employeeId, name, email, department, designation, phone } = req.body;

      const existing = db.teachers.find(
        (t) => t.employeeId.toLowerCase() === employeeId.toLowerCase() || t.email.toLowerCase() === email.toLowerCase()
      );

      if (existing) {
        throw new AppError('Teacher with this Employee ID or Email already exists.', 400);
      }

      const newTeacher: TeacherStore = {
        id: `t-${Date.now()}`,
        employeeId,
        name,
        email,
        department,
        designation: designation || 'Assistant Professor',
        phone: phone || '+1-555-0100',
        assignedDutiesCount: 0,
      };

      db.teachers.push(newTeacher);
      db.addActivity('Admin', 'Added Faculty Member', `${name} (${department})`, 'info');

      res.status(201).json({
        success: true,
        message: 'Faculty member added successfully.',
        data: newTeacher,
      });
    } catch (error) {
      next(error);
    }
  }

  static deleteTeacher(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const index = db.teachers.findIndex((t) => t.id === id);

      if (index === -1) {
        throw new AppError('Faculty record not found.', 404);
      }

      const removed = db.teachers.splice(index, 1)[0];
      db.addActivity('Admin', 'Deleted Faculty', `${removed.name}`, 'danger');

      res.status(200).json({
        success: true,
        message: 'Faculty record deleted successfully.',
      });
    } catch (error) {
      next(error);
    }
  }
}
