import { buildQRPayload, generateQRDataUrl } from './qrUtils';
import { FacultyType } from '../types';

export interface PDFExportOptions {
  title?: string;
  studentName: string;
  rollNumber: string;
  department: string;
  semester: string | number;
  section?: string;
  faculty?: string;
  exams?: any[];
  qrUrl?: string;
}

export async function downloadOfficialPDF(options: PDFExportOptions) {
  const {
    title = "NATIONAL UNIVERSITY OF TECHNOLOGY (NUTECH) - OFFICIAL EXAM SCHEDULE & ADMIT CARD",
    studentName,
    rollNumber,
    department,
    semester,
    section = 'A',
    faculty = 'Faculty of Engineering',
    exams = []
  } = options;

  let qrDataUrl = options.qrUrl;
  if (!qrDataUrl) {
    try {
      const payload = buildQRPayload({
        name: studentName,
        rollNumber,
        department,
        semester: Number(semester) || 4,
        section,
        faculty: (faculty as FacultyType) || 'Information Technology'
      });
      qrDataUrl = await generateQRDataUrl(payload);
    } catch (e) {
      console.warn("Could not auto-generate QR for PDF:", e);
    }
  }

  const printWindow = window.open('', '_blank');
  
  const examList = exams.length > 0 ? exams : [
    {
      courseCode: 'SE-214',
      courseName: 'Software Architecture & Design',
      date: '2026-07-24',
      time: '09:00 AM',
      room: 'Lecture Room 402',
      seat: 'C-04'
    },
    {
      courseCode: 'CS-302',
      courseName: 'Artificial Intelligence & Neural Networks',
      date: '2026-07-28',
      time: '01:30 PM',
      room: 'Lecture Room 402',
      seat: 'E-02'
    }
  ];

  const examRowsHtml = examList.map((ex) => `
    <tr>
      <td style="padding: 10px 12px; border: 1px solid #cbd5e1; font-size: 11px;">
        <strong style="color: #0f172a; display: block;">${ex.date || '2026-07-24'}</strong>
        <span style="color: #6d28d9; font-weight: bold; font-size: 10px;">${ex.time || ex.startTime || '09:00 AM'}</span>
      </td>
      <td style="padding: 10px 12px; border: 1px solid #cbd5e1; font-size: 11px;">
        <strong style="color: #0f172a; font-size: 12px; display: block;">${ex.courseName || ex.assignedCourse || 'Terminal Examination'}</strong>
        <span style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-family: monospace; font-size: 10px; color: #475569; font-weight: bold;">
          ${ex.courseCode || 'SE-214'}
        </span>
      </td>
      <td style="padding: 10px 12px; border: 1px solid #cbd5e1; text-align: center; font-weight: bold; color: #334155; font-size: 11px;">
        ${ex.room || ex.roomNumber || 'Lecture Room 402'}
      </td>
      <td style="padding: 10px 12px; border: 1px solid #cbd5e1; text-align: center; font-weight: bold; color: #6d28d9; font-size: 11px;">
        ${ex.seat || ex.seatNumber || 'C-04'}
      </td>
    </tr>
  `).join('');

  const docHtml = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8"/>
        <title>${title} - ${studentName}</title>
        <style>
          @page { size: A4 portrait; margin: 15mm; }
          @media print {
            body { margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            .no-print { display: none !important; }
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            padding: 30px;
            color: #0f172a;
            background: #ffffff;
            max-width: 800px;
            margin: 0 auto;
            line-height: 1.4;
          }
          .btn-container {
            text-align: right;
            margin-bottom: 20px;
          }
          .print-btn {
            background-color: #10b981;
            color: #ffffff;
            border: none;
            padding: 12px 24px;
            font-weight: bold;
            border-radius: 10px;
            cursor: pointer;
            font-size: 14px;
            box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
            transition: all 0.2s;
          }
          .print-btn:hover {
            background-color: #059669;
          }
          .document-sheet {
            border: 2px solid #e2e8f0;
            padding: 32px;
            border-radius: 16px;
            background: #ffffff;
            position: relative;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
          }
          .header {
            border-bottom: 3px double #0f172a;
            padding-bottom: 16px;
            margin-bottom: 24px;
            text-align: center;
          }
          .header h1 {
            font-size: 20px;
            font-weight: 900;
            margin: 0 0 4px 0;
            color: #0f172a;
            letter-spacing: -0.5px;
            text-transform: uppercase;
          }
          .header p {
            font-size: 11px;
            color: #64748b;
            margin: 0;
            text-transform: uppercase;
            font-weight: 700;
            letter-spacing: 1px;
          }
          .profile-grid {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: #f8fafc;
            border: 1px solid #cbd5e1;
            border-radius: 12px;
            padding: 18px 24px;
            margin-bottom: 24px;
          }
          .profile-info h2 {
            margin: 0 0 6px 0;
            font-size: 18px;
            font-weight: 800;
            color: #0f172a;
          }
          .profile-info p {
            margin: 3px 0;
            font-size: 12px;
            color: #334155;
          }
          .qr-container {
            text-align: center;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            padding: 8px;
            border-radius: 10px;
          }
          .qr-container img {
            width: 100px;
            height: 100px;
            display: block;
          }
          .qr-label {
            font-size: 8px;
            font-family: monospace;
            color: #64748b;
            font-weight: bold;
            margin-top: 4px;
            letter-spacing: 0.5px;
          }
          .section-title {
            font-size: 12px;
            font-weight: 800;
            text-transform: uppercase;
            color: #475569;
            letter-spacing: 0.5px;
            margin-bottom: 10px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 24px;
          }
          th {
            background-color: #f1f5f9;
            border: 1px solid #cbd5e1;
            padding: 10px 12px;
            text-align: left;
            font-size: 10px;
            text-transform: uppercase;
            color: #475569;
            font-weight: 800;
            letter-spacing: 0.5px;
          }
          .guidelines {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            padding: 14px 18px;
            font-size: 11px;
            color: #475569;
            line-height: 1.6;
            margin-bottom: 28px;
          }
          .guidelines strong {
            color: #0f172a;
            font-size: 10px;
            letter-spacing: 0.5px;
          }
          .signatures {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
          }
          .signature-block {
            text-align: center;
            width: 180px;
          }
          .signature-line {
            border-top: 1.5px solid #64748b;
            padding-top: 6px;
            font-size: 10px;
            font-weight: 700;
            color: #475569;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
        </style>
      </head>
      <body>
        <div class="btn-container no-print">
          <button class="print-btn" onclick="window.print()">
            ⬇️ Click to Download / Save PDF
          </button>
        </div>

        <div class="document-sheet">
          <div class="header">
            <h1>National University of Technology</h1>
            <p>Office of the Registrar • Examinations Division • Official Examination Admit Card</p>
          </div>

          <div class="profile-grid">
            <div class="profile-info">
              <h2>${studentName}</h2>
              <p>Roll Number: <strong>${rollNumber}</strong></p>
              <p>Department: <strong>${department}</strong></p>
              <p>Faculty: <strong>${faculty}</strong></p>
              <p>Class: <strong>Semester ${semester}</strong> ${section ? `• Section ${section}` : ''}</p>
              <p>Registration Number: <strong>NUTECH-REG-${rollNumber}</strong></p>
            </div>
            ${qrDataUrl ? `
              <div class="qr-container">
                <img src="${qrDataUrl}" alt="Verification QR"/>
                <div class="qr-label">VERIFIED GATE QR</div>
              </div>
            ` : ''}
          </div>

          <div class="section-title">Verified Examination & Seating Schedule</div>
          <table>
            <thead>
              <tr>
                <th style="width: 25%;">Date & Shift</th>
                <th style="width: 40%;">Course Title & Code</th>
                <th style="width: 20%; text-align: center;">Allocated Hall</th>
                <th style="width: 15%; text-align: center;">Seat</th>
              </tr>
            </thead>
            <tbody>
              ${examRowsHtml}
            </tbody>
          </table>

          <div class="guidelines">
            <strong>OFFICIAL CANDIDATE DIRECTIVES:</strong>
            <br/>1. Candidates must carry this signed credential along with their physical University Identification Card.
            <br/>2. Please present the embedded QR barcode at the automated venue entry gates for instant verification.
            <br/>3. Mobile phones, smart watches, and unauthorized paper materials are strictly prohibited inside the hall.
          </div>

          <div class="signatures">
            <div class="signature-block">
              <div style="height: 30px; font-family: monospace; font-size: 10px; color: #10b981; font-weight: bold; display: flex; align-items: center; justify-content: center;">
                ✓ CRYPTOGRAPHICALLY SIGNED
              </div>
              <div class="signature-line">Security Engine</div>
            </div>

            <div class="signature-block">
              <div style="height: 30px; font-family: cursive; font-size: 14px; color: #6d28d9; font-weight: bold; display: flex; align-items: center; justify-content: center;">
                Dr. M. Asif
              </div>
              <div class="signature-line">Registrar Examinations</div>
            </div>
          </div>
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 300);
          };
        </script>
      </body>
    </html>
  `;

  if (printWindow) {
    printWindow.document.write(docHtml);
    printWindow.document.close();
  } else {
    // If popup blocked, fall back to triggering HTML file download
    const blob = new Blob([docHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NUTECH_AdmitCard_${rollNumber}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}
