import React, { useState, useMemo } from 'react';
import { 
  FileText, Download, Printer, ShieldCheck, 
  Layers, Landmark, BookOpen, Users, ClipboardList, 
  Search, ShieldAlert, History, UserCheck, Calendar, Filter, Trash2, Sliders, CheckCircle2 
} from 'lucide-react';
import { Room, Exam, Teacher } from '../types';
import TiltCard from './TiltCard';

interface ReportsViewProps {
  rooms: Room[];
  exams: Exam[];
  teachers: Teacher[];
}

export default function ReportsView({ rooms, exams, teachers }: ReportsViewProps) {
  const [activeReport, setActiveReport] = useState<'room' | 'student' | 'teacher' | 'attendance' | 'audit'>('room');
  
  // Audit Logs Search & Filters
  const [auditQuery, setAuditQuery] = useState('');
  const [auditFilter, setAuditFilter] = useState<'all' | 'schedule' | 'seat' | 'user' | 'system'>('all');

  // Hard-coded list of highly descriptive audit logs
  const [auditLogs, setAuditLogs] = useState([
    { id: 'log-1', timestamp: '2026-07-20 09:14:32 AM', action: 'Smart seat allocation compiled for Room 402', user: 'Registrar Admin', category: 'seat', severity: 'info', ip: '192.168.1.102' },
    { id: 'log-2', timestamp: '2026-07-20 09:11:05 AM', action: 'Teacher duty list regenerated: Auto-balanced workload parameters', user: 'Registrar Admin', category: 'schedule', severity: 'info', ip: '192.168.1.102' },
    { id: 'log-3', timestamp: '2026-07-19 04:30:15 PM', action: 'System-wide notice issued: "Exam Room Changed" alert broadcasted', user: 'Registrar Admin', category: 'system', severity: 'warning', ip: '192.168.1.102' },
    { id: 'log-4', timestamp: '2026-07-19 02:45:00 PM', action: 'New Exam schedule uploaded: "Software Engineering (SE-412)"', user: 'AI Scheduler', category: 'schedule', severity: 'info', ip: 'System Core' },
    { id: 'log-5', timestamp: '2026-07-19 11:20:41 AM', action: 'Designated Seat B-04 as Reserved in Room 402', user: 'Registrar Admin', category: 'seat', severity: 'warning', ip: '192.168.1.102' },
    { id: 'log-6', timestamp: '2026-07-18 01:15:22 PM', action: 'Added 12 new candidates via bulk spreadsheet upload', user: 'System Import Service', category: 'user', severity: 'info', ip: 'Office Client 4' },
    { id: 'log-7', timestamp: '2026-07-18 10:00:05 AM', action: 'User "Dr. Asif" assigned primary invigilator status', user: 'Registrar Admin', category: 'schedule', severity: 'info', ip: '192.168.1.102' },
    { id: 'log-8', timestamp: '2026-07-17 05:00:10 PM', action: 'Academic calendar updated: Tomorrow slot rescheduled', user: 'Vice Chancellor Office', category: 'system', severity: 'critical', ip: 'Secured Terminal' }
  ]);

  // Filtered Audit Logs
  const filteredLogs = useMemo(() => {
    return auditLogs.filter(log => {
      const matchesSearch = log.action.toLowerCase().includes(auditQuery.toLowerCase()) || 
                            log.user.toLowerCase().includes(auditQuery.toLowerCase()) ||
                            log.category.toLowerCase().includes(auditQuery.toLowerCase());
      const matchesCategory = auditFilter === 'all' ? true : log.category === auditFilter;
      return matchesSearch && matchesCategory;
    });
  }, [auditLogs, auditQuery, auditFilter]);

  const triggerAction = (type: 'print' | 'download') => {
    if (activeReport === 'audit') {
      if (type === 'print') {
        const printWindow = window.open("", "_blank");
        if (printWindow) {
          printWindow.document.write(`
            <html>
              <head>
                <title>System Audit Logs - National University of Technology (NUTECH)</title>
                <style>
                  body { font-family: monospace; padding: 20px; font-size: 11px; color: #000000; }
                  h1 { border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; text-align: center; color: #000000; font-weight: 900; }
                  table { width: 100%; border-collapse: collapse; }
                  th, td { border: 1px solid #ddd; padding: 8px; text-align: left; color: #000000; }
                  th { background-color: #f2f2f2; color: #000000; font-weight: bold; }
                </style>
              </head>
              <body>
                <h1>NATIONAL UNIVERSITY OF TECHNOLOGY (NUTECH) - SECURE SYSTEM AUDIT TRAIL</h1>
                <p>Printed on: ${new Date().toLocaleString()}</p>
                <table>
                  <thead>
                    <tr>
                      <th>Timestamp</th>
                      <th>Category</th>
                      <th>Activity Description</th>
                      <th>Triggered By</th>
                      <th>IP/Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filteredLogs.map(l => `
                      <tr>
                        <td>${l.timestamp}</td>
                        <td>${l.category.toUpperCase()}</td>
                        <td>${l.action}</td>
                        <td>${l.user}</td>
                        <td>${l.ip}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
                <script>window.print();</script>
              </body>
            </html>
          `);
          printWindow.document.close();
        }
      } else {
        // Export CSV
        let csvContent = "data:text/csv;charset=utf-8,Timestamp,Category,Activity Description,Triggered By,IP Source\n";
        filteredLogs.forEach(l => {
          csvContent += `"${l.timestamp}","${l.category.toUpperCase()}","${l.action}","${l.user}","${l.ip}"\n`;
        });
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `system_audit_logs_${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      return;
    }

    if (type === 'print') {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        let title = "NUTECH Institutional Registry Report";
        let contentHtml = "";

        if (activeReport === 'room') {
          title = "Room Seating Plan - Official Allocation Register";
          contentHtml = `
            <h2>Rooms & Seating Capacity Summary</h2>
            <table>
              <thead>
                <tr>
                  <th>Room / Hall Name</th>
                  <th>Building Block</th>
                  <th>Capacity</th>
                  <th>Allocated Seats</th>
                  <th>Available</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${rooms.map(r => `
                  <tr>
                    <td><strong>${r.roomNumber}</strong></td>
                    <td>${r.building}</td>
                    <td>${r.capacity}</td>
                    <td>${r.occupiedSeats || 0}</td>
                    <td>${r.capacity - (r.occupiedSeats || 0)}</td>
                    <td>${r.status.toUpperCase()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `;
        } else if (activeReport === 'student') {
          title = "Student Examination Schedule Master Register";
          contentHtml = `
            <h2>Examinations Calendar & Course Codes</h2>
            <table>
              <thead>
                <tr>
                  <th>Course Code</th>
                  <th>Course Title</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Exam Date</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                ${exams.map(e => `
                  <tr>
                    <td><strong>${e.courseCode}</strong></td>
                    <td>${e.courseName}</td>
                    <td>${e.department}</td>
                    <td>Semester ${e.semester}</td>
                    <td>${e.date}</td>
                    <td>${e.time} (${e.duration} mins)</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `;
        } else if (activeReport === 'teacher') {
          title = "Faculty Invigilation & Proctor Roster";
          contentHtml = `
            <h2>Teacher Duty Allocations</h2>
            <table>
              <thead>
                <tr>
                  <th>Teacher Name</th>
                  <th>Teacher ID</th>
                  <th>Department</th>
                  <th>Duties Assigned</th>
                  <th>Availability Status</th>
                </tr>
              </thead>
              <tbody>
                ${teachers.map(t => `
                  <tr>
                    <td><strong>${t.name}</strong></td>
                    <td>${t.id}</td>
                    <td>${t.department}</td>
                    <td>${t.assignedDuties} / ${t.maxDuties}</td>
                    <td>${t.availability.toUpperCase()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `;
        } else if (activeReport === 'attendance') {
          title = "Examination Attendance & Gate Registration Sheet";
          contentHtml = `
            <h2>Room 402 - Active Seated Attendance Roster</h2>
            <table>
              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Candidate Name</th>
                  <th>Department</th>
                  <th>Room</th>
                  <th>Seat Number</th>
                  <th>Verification</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>FA23-BSE-001</td><td>Muhammad Ali</td><td>Software Engineering</td><td>Lecture Room 402</td><td>A-01</td><td>PRESENT [QR Verified]</td></tr>
                <tr><td>FA23-BSE-002</td><td>Fatima Noor</td><td>Software Engineering</td><td>Lecture Room 402</td><td>A-02</td><td>PRESENT [QR Verified]</td></tr>
                <tr><td>FA23-BSE-003</td><td>Usman Ahmed</td><td>Software Engineering</td><td>Lecture Room 402</td><td>A-03</td><td>PRESENT [QR Verified]</td></tr>
                <tr><td>FA23-BSE-004</td><td>Zainab Bibi</td><td>Software Engineering</td><td>Lecture Room 402</td><td>A-04</td><td>PRESENT [QR Verified]</td></tr>
                <tr><td>FA23-BSE-005</td><td>Hamza Khan</td><td>Software Engineering</td><td>Lecture Room 402</td><td>B-01</td><td>PRESENT [QR Verified]</td></tr>
              </tbody>
            </table>
          `;
        }

        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>${title}</title>
              <style>
                body { font-family: system-ui, sans-serif; padding: 30px; color: #000; font-size: 11px; }
                .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 20px; }
                .header h1 { margin: 0; font-size: 18px; text-transform: uppercase; }
                .header p { margin: 4px 0 0 0; color: #555; }
                table { width: 100%; border-collapse: collapse; margin-top: 15px; }
                th, td { border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left; }
                th { background-color: #f1f5f9; font-weight: bold; }
                tr:nth-child(even) { background-color: #f8fafc; }
              </style>
            </head>
            <body>
              <div class="header">
                <h1>National University of Technology (NUTECH)</h1>
                <p>${title} • Generated: ${new Date().toLocaleString()}</p>
              </div>
              ${contentHtml}
              <script>window.print();</script>
            </body>
          </html>
        `);
        printWindow.document.close();
      }
    } else {
      // Export CSV Spreadsheet
      let csvContent = "\uFEFF";
      let fileName = `${activeReport}_report_export.csv`;

      if (activeReport === 'room') {
        csvContent += "Room Number,Building,Capacity,Occupied Seats,Status\n";
        rooms.forEach(r => {
          csvContent += `"${r.roomNumber}","${r.building}","${r.capacity}","${r.occupiedSeats || 0}","${r.status}"\n`;
        });
      } else if (activeReport === 'student') {
        csvContent += "Course Code,Course Name,Department,Semester,Exam Date,Time,Duration (mins)\n";
        exams.forEach(e => {
          csvContent += `"${e.courseCode}","${e.courseName}","${e.department}","${e.semester}","${e.date}","${e.time}","${e.duration}"\n`;
        });
      } else if (activeReport === 'teacher') {
        csvContent += "Teacher Name,Teacher ID,Department,Assigned Duties,Max Duties,Availability\n";
        teachers.forEach(t => {
          csvContent += `"${t.name}","${t.id}","${t.department}","${t.assignedDuties}","${t.maxDuties}","${t.availability}"\n`;
        });
      } else {
        csvContent += "Roll Number,Candidate Name,Department,Room,Seat Number,Verification Status\n";
        csvContent += '"FA23-BSE-001","Muhammad Ali","Software Engineering","Lecture Room 402","A-01","PRESENT"\n';
        csvContent += '"FA23-BSE-002","Fatima Noor","Software Engineering","Lecture Room 402","A-02","PRESENT"\n';
        csvContent += '"FA23-BSE-003","Usman Ahmed","Software Engineering","Lecture Room 402","A-03","PRESENT"\n';
      }

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Institutional Reports & Audit Logs</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Generate printable folders, download spreadsheets, and audit the cryptographic schedule access logs.
          </p>
        </div>

        <div className="flex gap-2 text-xs">
          <button 
            onClick={() => triggerAction('print')}
            className="px-3.5 py-2.5 border border-gray-250 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-650 dark:text-gray-300 rounded-xl font-bold flex items-center gap-1.5 transition-all cursor-pointer bg-white dark:bg-slate-900 shadow-xs"
          >
            <Printer className="w-4 h-4 text-violet-500" />
            Print Registry
          </button>
          <button 
            onClick={() => triggerAction('download')}
            className="px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold flex items-center gap-1.5 shadow-md shadow-violet-600/15 cursor-pointer transition-all"
          >
            <Download className="w-4 h-4" />
            Export Folder
          </button>
        </div>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Reports Navigation side card */}
        <TiltCard className="lg:col-span-1 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs h-fit space-y-1">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 block mb-3">Folders</span>
          {[
            { id: 'room', name: 'Room Seating Plan', desc: 'Room-wise seated arrangements' },
            { id: 'student', name: 'Student Schedule', desc: 'Comprehensive cohort timetables' },
            { id: 'teacher', name: 'Teacher Duty List', desc: 'Invigilation proctor records' },
            { id: 'attendance', name: 'Attendance Sheets', desc: 'Form-ready attendance registries' },
            { id: 'audit', name: 'Security Audit Trail', desc: 'Log chronological modifications' }
          ].map((report) => (
            <button
              key={report.id}
              onClick={() => setActiveReport(report.id as any)}
              className={`w-full text-left px-3.5 py-3 rounded-xl transition-all cursor-pointer flex flex-col gap-0.5 ${
                activeReport === report.id
                  ? 'bg-violet-50 dark:bg-violet-950/20 text-violet-600 dark:text-violet-400 border-l-4 border-violet-500 rounded-l-none'
                  : 'hover:bg-gray-50 dark:hover:bg-slate-800/50 text-gray-700 dark:text-gray-300'
              }`}
            >
              <span className="text-xs font-bold flex items-center gap-1.5">
                {report.id === 'audit' && <History className="w-3.5 h-3.5 text-violet-500" />}
                {report.name}
              </span>
              <span className="text-[10px] text-gray-400 font-medium line-clamp-1">{report.desc}</span>
            </button>
          ))}
        </TiltCard>

        {/* Content Viewer */}
        <TiltCard className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs p-6 md:p-8 min-h-[480px] flex flex-col justify-between">
          <div>
            {/* Header metadata layout */}
            <div className="flex justify-between items-center pb-5 mb-6 border-b border-gray-100 dark:border-slate-800 text-xs">
              <div>
                <span className="font-black text-slate-900 dark:text-white uppercase block">National University of Technology (NUTECH)</span>
                <span className="text-gray-400">Office of the Registrar • Exams Division</span>
              </div>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-lg flex items-center gap-1 uppercase tracking-wide">
                <ShieldCheck className="w-3.5 h-3.5" /> Approved Register
              </span>
            </div>

            {/* Layout content depending on selected folder */}
            {activeReport === 'room' && (
              <div className="space-y-4 animate-fade-in text-xs">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">Active Room Allocation Plans</h3>
                <div className="space-y-3 pt-2">
                  {rooms.map(room => (
                    <div key={room.id} className="p-4 bg-gray-50 dark:bg-slate-800/40 border border-gray-100 dark:border-slate-800 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Landmark className="w-4 h-4 text-violet-500" />
                        <div>
                          <span className="font-bold text-gray-900 dark:text-white block">{room.roomNumber}</span>
                          <span className="text-gray-400 text-[11px]">{room.building}</span>
                        </div>
                      </div>
                      <span className="font-mono font-bold text-gray-700 dark:text-gray-300">
                        {room.occupiedSeats} / {room.capacity} Allocated
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeReport === 'student' && (
              <div className="space-y-4 animate-fade-in text-xs">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">Student Master Examination Timetable</h3>
                <div className="space-y-3 pt-2">
                  {exams.map(ex => (
                    <div key={ex.id} className="p-4 bg-gray-50 dark:bg-slate-800/40 border border-gray-100 dark:border-slate-800 rounded-xl flex justify-between items-center">
                      <div>
                        <span className="font-bold text-gray-900 dark:text-white block">{ex.courseName}</span>
                        <span className="text-gray-400 text-[11px]">{ex.courseCode} • {ex.department}</span>
                      </div>
                      <div className="text-right text-xs">
                        <span className="block font-bold text-violet-600">{ex.date}</span>
                        <span className="text-gray-400">{ex.time} AM</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeReport === 'teacher' && (
              <div className="space-y-4 animate-fade-in text-xs">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">Proctoring Duty Roster</h3>
                <div className="space-y-3 pt-2">
                  {teachers.slice(0, 4).map(teacher => (
                    <div key={teacher.id} className="p-4 bg-gray-50 dark:bg-slate-800/40 border border-gray-100 dark:border-slate-800 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="font-bold text-gray-900 dark:text-white block">{teacher.name}</span>
                        <span className="text-gray-400 text-[11px]">{teacher.department}</span>
                      </div>
                      <span className="font-bold text-violet-600">
                        {teacher.assignedDuties} duties proctored
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeReport === 'attendance' && (
              <div className="space-y-4 animate-fade-in text-xs">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">Signature-Ready Attendance Registries</h3>
                <p className="text-xs text-gray-500">Includes signature layouts, candidate verification tables, and barcode fields.</p>
                <div className="p-5 border border-dashed border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900 rounded-xl text-center">
                  <ClipboardList className="w-8 h-8 mx-auto text-violet-500 mb-2" />
                  <span className="block font-bold text-gray-700 dark:text-gray-200">Attendance sheets are populated</span>
                  <span className="text-[10px] text-gray-400 block mt-0.5">Click "Export Document" to download formatted registers as sheets</span>
                </div>
              </div>
            )}

            {/* Immersive Security Audit Trail */}
            {activeReport === 'audit' && (
              <div className="space-y-4 animate-fade-in text-xs">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                    <History className="w-4 h-4 text-violet-500" />
                    Cryptographic Schedule Modifications Audit Log
                  </h3>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    SECURED LOCKS
                  </span>
                </div>
                <p className="text-xs text-gray-500">Chronological trail of room, seating, calendar and teacher duty scheduling adjustments.</p>

                {/* Audit Filters and Search Bar */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search activity, username, or severity..."
                      value={auditQuery}
                      onChange={(e) => setAuditQuery(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 pl-9 pr-4 py-2 rounded-xl outline-none text-xs text-gray-950 dark:text-white"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-3 py-1.5 rounded-xl shrink-0">
                    <Filter className="w-3.5 h-3.5 text-gray-400" />
                    <select
                      value={auditFilter}
                      onChange={(e: any) => setAuditFilter(e.target.value)}
                      className="bg-transparent border-none focus:outline-none text-xs text-gray-600 dark:text-gray-300 font-semibold"
                    >
                      <option value="all">All Logs</option>
                      <option value="schedule">Schedule Edits</option>
                      <option value="seat">Seating Changes</option>
                      <option value="user">User Actions</option>
                      <option value="system">System Events</option>
                    </select>
                  </div>
                </div>

                {/* Audit Grid Table */}
                <div className="overflow-x-auto border border-gray-150 dark:border-slate-800 rounded-xl mt-3">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-slate-800/60 border-b border-gray-150 dark:border-slate-800 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        <th className="px-4 py-2.5">Timestamp</th>
                        <th className="px-4 py-2.5">Class</th>
                        <th className="px-4 py-2.5">Activity Description</th>
                        <th className="px-4 py-2.5">Authorized User</th>
                        <th className="px-4 py-2.5">Source IP</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-800/65 font-medium text-gray-700 dark:text-gray-300">
                      {filteredLogs.length > 0 ? (
                        filteredLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/10 transition-colors">
                            <td className="px-4 py-2.5 font-mono text-[10px] text-gray-400 shrink-0">{log.timestamp}</td>
                            <td className="px-4 py-2.5">
                              <span className={`inline-flex px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                                log.category === 'system' 
                                  ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40' 
                                  : log.category === 'seat'
                                  ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/40'
                                  : 'bg-violet-50 text-violet-600 dark:bg-violet-950/40'
                              }`}>
                                {log.category}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 text-xs text-gray-900 dark:text-white font-bold">{log.action}</td>
                            <td className="px-4 py-2.5 font-semibold text-gray-650">{log.user}</td>
                            <td className="px-4 py-2.5 font-mono text-[10px] text-gray-400">{log.ip}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="text-center py-8 text-gray-400">
                            No matching audit logs discovered for query.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-gray-100 dark:border-slate-800 mt-6 text-center text-[10px] font-mono font-bold text-gray-700 dark:text-gray-300 uppercase tracking-widest">
            National University of Technology (NUTECH) Verification Registry
          </div>
        </TiltCard>

      </div>

    </div>
  );
}
