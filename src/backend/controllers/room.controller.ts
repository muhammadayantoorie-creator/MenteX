import { Request, Response, NextFunction } from 'express';
import { db, RoomStore } from '../database/db';
import { AppError } from '../middleware/error.middleware';

export class RoomController {
  static getAllRooms(req: Request, res: Response) {
    const { building, activeOnly } = req.query;
    let rooms = [...db.rooms];

    if (building) {
      rooms = rooms.filter((r) => r.building.toLowerCase() === String(building).toLowerCase());
    }

    if (activeOnly === 'true') {
      rooms = rooms.filter((r) => r.isActive);
    }

    res.status(200).json({
      success: true,
      count: rooms.length,
      data: rooms,
    });
  }

  static createRoom(req: Request, res: Response, next: NextFunction) {
    try {
      const { roomNumber, building, floor, rows, columns, benchCapacity } = req.body;

      const existing = db.rooms.find((r) => r.roomNumber.toLowerCase() === roomNumber.toLowerCase());
      if (existing) {
        throw new AppError('Examination hall or room with this name already exists.', 400);
      }

      const numRows = Number(rows);
      const numCols = Number(columns);
      const bCap = Number(benchCapacity || 2);
      const capacity = numRows * numCols * bCap;

      const newRoom: RoomStore = {
        id: `r-${Date.now()}`,
        roomNumber,
        building: building || 'Main Campus Wing',
        floor: Number(floor || 1),
        rows: numRows,
        columns: numCols,
        benchCapacity: bCap,
        capacity,
        isActive: true,
      };

      db.rooms.push(newRoom);
      db.addActivity('Admin', 'Added Examination Room', `${roomNumber} (Cap: ${capacity})`, 'success');

      res.status(201).json({
        success: true,
        message: 'Examination room created successfully.',
        data: newRoom,
      });
    } catch (error) {
      next(error);
    }
  }

  static toggleRoomStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const room = db.rooms.find((r) => r.id === id);

      if (!room) {
        throw new AppError('Room not found.', 404);
      }

      room.isActive = !room.isActive;
      db.addActivity('Admin', 'Updated Room Status', `${room.roomNumber} is now ${room.isActive ? 'Active' : 'Maintenance'}`, 'warning');

      res.status(200).json({
        success: true,
        message: `Room status updated to ${room.isActive ? 'Active' : 'Maintenance'}.`,
        data: room,
      });
    } catch (error) {
      next(error);
    }
  }
}
