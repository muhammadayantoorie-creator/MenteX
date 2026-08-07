import { Request, Response } from 'express';
import { db } from '../database/db';

export class ActivityController {
  static getRecentActivities(req: Request, res: Response) {
    res.status(200).json({
      success: true,
      count: db.activities.length,
      data: db.activities,
    });
  }
}
