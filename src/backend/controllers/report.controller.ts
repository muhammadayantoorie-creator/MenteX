import { Request, Response, NextFunction } from 'express';
import { PdfService } from '../services/pdf.service';
import { ExcelService } from '../services/excel.service';

export class ReportController {
  static async exportPdf(req: Request, res: Response, next: NextFunction) {
    try {
      const { roomId } = req.query;
      const pdfBuffer = await PdfService.generateSeatingPlanPdf(roomId ? String(roomId) : undefined);

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="seating-plan.pdf"');
      res.send(pdfBuffer);
    } catch (error) {
      next(error);
    }
  }

  static async exportExcel(req: Request, res: Response, next: NextFunction) {
    try {
      const { roomId } = req.query;
      const excelBuffer = await ExcelService.generateSeatingPlanExcel(roomId ? String(roomId) : undefined);

      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename="seating-plan.xlsx"');
      res.send(excelBuffer);
    } catch (error) {
      next(error);
    }
  }
}
