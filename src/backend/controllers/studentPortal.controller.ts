import { Request, Response, NextFunction } from 'express';
import { StudentPortalService } from '../services/studentPortal.service';

export class StudentPortalController {
  /**
   * GET /api/v1/student-portal/profile/:identifier
   */
  static async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const { identifier } = req.params;
      const data = await StudentPortalService.getProfile(identifier);
      res.status(200).json({
        success: true,
        message: 'Student profile retrieved successfully.',
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/student-portal/schedule/:identifier
   */
  static async getSchedule(req: Request, res: Response, next: NextFunction) {
    try {
      const { identifier } = req.params;
      const data = await StudentPortalService.getSchedule(identifier);
      res.status(200).json({
        success: true,
        message: 'Student examination timetable and seating plan retrieved successfully.',
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/student-portal/admit-card/:identifier
   */
  static async getAdmitCard(req: Request, res: Response, next: NextFunction) {
    try {
      const { identifier } = req.params;
      const data = await StudentPortalService.getAdmitCardData(identifier);
      res.status(200).json({
        success: true,
        message: 'Official Admit Card metadata and QR signature generated successfully.',
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/student-portal/admit-card/:identifier/pdf
   */
  static async downloadAdmitCardPdf(req: Request, res: Response, next: NextFunction) {
    try {
      const { identifier } = req.params;
      const pdfBuffer = await StudentPortalService.generateAdmitCardPdf(identifier);

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=NUTECH_AdmitCard_${identifier}.pdf`);
      res.send(pdfBuffer);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/student-portal/appeals/:identifier
   */
  static async getAppeals(req: Request, res: Response, next: NextFunction) {
    try {
      const { identifier } = req.params;
      const data = await StudentPortalService.getAppeals(identifier);
      res.status(200).json({
        success: true,
        count: data.length,
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/student-portal/appeals
   */
  static async submitAppeal(req: Request, res: Response, next: NextFunction) {
    try {
      const { studentIdentifier, type, subject, description } = req.body;
      if (!studentIdentifier || !subject || !description) {
        return res.status(400).json({
          success: false,
          message: 'studentIdentifier, subject, and description are required.',
        });
      }

      const appeal = await StudentPortalService.submitAppeal({
        studentIdentifier,
        type: type || 'Clash',
        subject,
        description,
      });

      res.status(201).json({
        success: true,
        message: 'Examination appeal submitted successfully.',
        data: appeal,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/student-portal/announcements
   */
  static async getAnnouncements(req: Request, res: Response, next: NextFunction) {
    try {
      const department = req.query.department as string | undefined;
      const data = await StudentPortalService.getAnnouncements(department);
      res.status(200).json({
        success: true,
        count: data.length,
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/student-portal/verify-gate-qr
   */
  static async verifyGateQr(req: Request, res: Response, next: NextFunction) {
    try {
      const { qrText, scannedBy } = req.body;
      if (!qrText) {
        return res.status(400).json({
          success: false,
          message: 'qrText parameter is required for gate admission verification.',
        });
      }

      const result = await StudentPortalService.verifyGateQR(qrText, scannedBy || 'Hall Entrance Gate');
      res.status(200).json({
        success: result.isValid,
        status: result.status,
        message: result.errorMessage || `VERIFIED: Candidate ${result.payload?.studentName} checked in successfully.`,
        data: result.payload,
      });
    } catch (error) {
      next(error);
    }
  }
}
