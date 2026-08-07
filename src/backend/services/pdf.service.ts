import PDFDocument from 'pdfkit';
import { db } from '../database/db';
import { AppError } from '../middleware/error.middleware';

export class PdfService {
  static generateSeatingPlanPdf(roomId?: string): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument({ margin: 40, size: 'A4' });
        const buffers: Buffer[] = [];

        doc.on('data', (chunk) => buffers.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(buffers)));

        // Header
        doc.fontSize(20).text('NATIONAL UNIVERSITY OF TECHNOLOGY', { align: 'center' });
        doc.fontSize(14).text('Office of Controller of Examinations', { align: 'center' });
        doc.moveDown();
        doc.fontSize(16).text('EXAMINATION SEATING ALLOCATION PLAN', { align: 'center', underline: true });
        doc.moveDown();

        const filterRoom = roomId ? db.rooms.find((r) => r.id === roomId) : db.rooms[0];
        if (filterRoom) {
          doc.fontSize(12).text(`Examination Hall: ${filterRoom.roomNumber} (${filterRoom.building})`);
          doc.text(`Capacity: ${filterRoom.capacity} Candidates | Grid: ${filterRoom.rows} Rows x ${filterRoom.columns} Benches`);
          doc.moveDown();
        }

        const seats = roomId ? db.seats.filter((s) => s.roomId === roomId) : db.seats;

        if (seats.length === 0) {
          doc.text('No candidate allocations found for this examination hall.');
        } else {
          // Table Headers
          doc.fontSize(10).fillColor('#000000');
          doc.text('Seat No | Student Roll Number | Candidate Name | Course Code | Department', { underline: true });
          doc.moveDown(0.5);

          seats.forEach((seat) => {
            doc.fontSize(9).text(
              `${seat.seatNumber.padEnd(8)} | ${seat.studentRoll.padEnd(14)} | ${seat.studentName.padEnd(20)} | ${seat.courseCode.padEnd(10)} | ${seat.department}`
            );
          });
        }

        doc.moveDown(2);
        doc.fontSize(10).text(`Generated on: ${new Date().toLocaleString()} | MenteX System Integrity Sealed`, { align: 'right' });

        doc.end();
      } catch (error) {
        reject(new AppError('Failed to generate PDF document.', 500));
      }
    });
  }
}
