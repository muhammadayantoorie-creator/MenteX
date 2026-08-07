import { Request, Response, NextFunction } from 'express';
import { DutyService } from '../services/duty.service';
import { db } from '../database/db';

export class DutyController {
  static autoDistribute(req: Request, res: Response, next: NextFunction) {
    try {
      const result = DutyService.autoDistributeDuties();
      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static getAllDuties(req: Request, res: Response) {
    res.status(200).json({
      success: true,
      count: db.duties.length,
      data: db.duties,
    });
  }

  static getTeacherDutyRoster(req: Request, res: Response, next: NextFunction) {
    try {
      const { teacherId } = req.params;
      const result = DutyService.getTeacherDuties(teacherId);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}
