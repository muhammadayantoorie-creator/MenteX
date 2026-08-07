import { Request, Response, NextFunction } from 'express';
import { AllocationService } from '../services/allocation.service';

export class AllocationController {
  static generateAllocation(req: Request, res: Response, next: NextFunction) {
    try {
      const { examIds, roomIds, antiCheatingLevel } = req.body;
      const result = AllocationService.generateAllocation({
        examIds,
        roomIds,
        antiCheatingLevel,
      });

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  static getSeatMap(req: Request, res: Response) {
    const { roomId, examId } = req.query;
    const seats = AllocationService.getSeatMapByRoomAndExam(
      roomId ? String(roomId) : undefined,
      examId ? String(examId) : undefined
    );

    res.status(200).json({
      success: true,
      count: seats.length,
      data: seats,
    });
  }

  static getStudentSeat(req: Request, res: Response, next: NextFunction) {
    try {
      const { identifier } = req.params;
      const result = AllocationService.getStudentSeat(identifier);

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}
