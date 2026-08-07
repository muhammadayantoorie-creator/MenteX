import { Request, Response, NextFunction } from 'express';
import { buildQRPayload, generateQRDataUrl, verifyAndRecordQRAttendance, getAttendanceLogs } from '../../utils/qrUtils';
import { db } from '../database/db';
import { AppError } from '../middleware/error.middleware';

export class QRController {
  /**
   * Generate QR Code payload and high-resolution base64 PNG data URL
   */
  static async generateQR(req: Request, res: Response, next: NextFunction) {
    try {
      const { studentId, rollNumber, examId, roomNumber, seatNumber } = req.body;

      // Locate student in database if available
      const foundStudent = db.students.find(
        (s) => (studentId && s.id === studentId) || (rollNumber && s.rollNumber.toLowerCase() === String(rollNumber).toLowerCase())
      );

      const payload = buildQRPayload(
        foundStudent ? {
          id: foundStudent.id,
          rollNumber: foundStudent.rollNumber,
          name: foundStudent.name,
          department: foundStudent.department,
          semester: foundStudent.semester,
          section: foundStudent.section || 'A'
        } : req.body,
        {
          allocationId: examId,
          roomNumber,
          seatLabel: seatNumber
        }
      );

      const qrDataUrl = await generateQRDataUrl(payload);

      res.status(200).json({
        success: true,
        message: 'QR Code generated and cryptographically signed successfully.',
        data: {
          payload,
          qrDataUrl
        }
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Verify scanned QR Code text and record student attendance
   */
  static verifyQR(req: Request, res: Response, next: NextFunction) {
    try {
      const { qrText, scannedBy } = req.body;

      if (!qrText) {
        throw new AppError('qrText string parameter is required for verification.', 400);
      }

      const result = verifyAndRecordQRAttendance(qrText, scannedBy || 'Invigilator Gate');

      if (!result.isValid) {
        return res.status(200).json({
          success: false,
          status: result.status,
          message: result.errorMessage,
          data: result.payload,
          existingRecord: result.existingRecord
        });
      }

      // Log activity in backend
      if (result.payload) {
        db.addActivity(
          scannedBy || 'Invigilator',
          'QR Gate Check-in',
          `${result.payload.studentName} (${result.payload.rollNumber}) -> Room ${result.payload.roomNumber}`,
          'success'
        );
      }

      res.status(200).json({
        success: true,
        status: result.status,
        message: `VERIFIED PRESENT: Student ${result.payload?.studentName} (${result.payload?.rollNumber}) successfully marked present.`,
        data: result.payload,
        scannedAt: result.scannedAt
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get live QR attendance logs
   */
  static getAttendance(req: Request, res: Response, next: NextFunction) {
    try {
      const logs = getAttendanceLogs();
      res.status(200).json({
        success: true,
        count: logs.length,
        data: logs
      });
    } catch (error) {
      next(error);
    }
  }
}
