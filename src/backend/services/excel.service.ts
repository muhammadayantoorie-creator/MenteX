import ExcelJS from 'exceljs';
import { db } from '../database/db';

export class ExcelService {
  static async generateSeatingPlanExcel(roomId?: string): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'MenteX System';
    workbook.created = new Date();

    const worksheet = workbook.addWorksheet('Seating Allocation');

    worksheet.columns = [
      { header: 'Seat Number', key: 'seatNumber', width: 15 },
      { header: 'Roll Number', key: 'studentRoll', width: 18 },
      { header: 'Student Name', key: 'studentName', width: 25 },
      { header: 'Course Code', key: 'courseCode', width: 15 },
      { header: 'Department', key: 'department', width: 25 },
      { header: 'Hall / Room', key: 'roomNumber', width: 18 },
      { header: 'Bench Position', key: 'benchPosition', width: 15 },
      { header: 'Attendance', key: 'attendance', width: 15 },
    ];

    // Styling header
    worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFF' } };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: '1E3A8A' }, // Primary Navy Blue
    };

    const seats = roomId ? db.seats.filter((s) => s.roomId === roomId) : db.seats;

    seats.forEach((s) => {
      worksheet.addRow({
        seatNumber: s.seatNumber,
        studentRoll: s.studentRoll,
        studentName: s.studentName,
        courseCode: s.courseCode,
        department: s.department,
        roomNumber: s.roomNumber,
        benchPosition: s.benchPosition,
        attendance: s.attendance,
      });
    });

    const buffer = await workbook.xlsx.writeBuffer();
    return Buffer.from(buffer);
  }
}
