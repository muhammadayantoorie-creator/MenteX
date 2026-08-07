import { Request, Response } from 'express';
import { db } from '../database/db';

export class SettingsController {
  static getSettings(req: Request, res: Response) {
    res.status(200).json({
      success: true,
      data: db.settings,
    });
  }

  static updateSettings(req: Request, res: Response) {
    db.settings = {
      ...db.settings,
      ...req.body,
    };
    db.persist();

    db.addActivity('Admin', 'Updated System Settings', 'Modified allocation rules', 'info');

    res.status(200).json({
      success: true,
      message: 'System settings updated successfully.',
      data: db.settings,
    });
  }
}
