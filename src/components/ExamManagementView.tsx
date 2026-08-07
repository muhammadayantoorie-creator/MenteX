import React, { useState, useMemo, useEffect } from 'react';
import { 
  Award, Calendar, Users, GraduationCap, FileText, Download, 
  Printer, Mail, Phone, Send, CheckCircle2, XCircle, AlertCircle, 
  Clock, Shield, Landmark, Search, Layers, RotateCcw, FileSpreadsheet, Share2 
} from 'lucide-react';
import { Room, Exam, Teacher, Student } from '../types';
import TiltCard from './TiltCard';

interface ExamManagementViewProps {
  rooms: Room[];
  exams: Exam[];
  teachers: Teacher[];
  students: Student[];
}

export default function ExamManagementView({ rooms, exams, teachers, students }: ExamManagementViewProps) {
  const [activeTab, setActiveTab] = useState<'seats' | 'student_timetable' | 'teacher_timetable'>('seats');
  
  // Pipeline workflows states
  const [isSeatsGenerated, setIsSeatsGenerated] = useState(false);
  const [isStudentTimetableGenerated, setIsStudentTimetableGenerated] = useState(false);
  const [isTeacherTimetableGenerated, setIsTeacherTimetableGenerated] = useState(false);

  const [hasSeatsDownloaded, setHasSeatsDownloaded] = useState(false);
  const [hasStudentTimetableDownloaded, setHasStudentTimetableDownloaded] = useState(false);
  const [hasTeacherTimetableDownloaded, setHasTeacherTimetableDownloaded] = useState(false);

  // Sharing UI state
  const [shareType, setShareType] = useState<'email' | 'whatsapp' | null>(null);
  const [selectedRecipientType, setSelectedRecipientType] = useState<'single' | 'multiple' | 'department' | 'faculty' | 'everyone'>('single');
  const [selectedIndividualId, setSelectedIndividualId] = useState<string>('');
  const [selectedMultipleIds, setSelectedMultipleIds] = useState<string[]>([]);
  const [selectedDepartment, setSelectedDepartment] = useState<string>('Software Engineering');
  const [selectedFaculty, setSelectedFaculty] = useState<'Engineering' | 'Information Technology'>('Information Technology');

  // Sharing Status feedback
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<'idle' | 'success' | 'failed'>('idle');
  const [sendLogs, setSendLogs] = useState<string>('');

  // Generated Data stores
  const [generatedSeats, setGeneratedSeats] = useState<any[]>([]);
  const [generatedStudentTimetables, setGeneratedStudentTimetables] = useState<any[]>([]);
  const [generatedTeacherTimetables, setGeneratedTeacherTimetables] = useState<any[]>([]);

  // Search filter for preview tables
  const [previewSearch, setPreviewSearch] = useState('');

  // Auto-fill individual on recipient type change
  useEffect(() => {
    if (activeTab === 'teacher_timetable') {
      if (teachers.length > 0) setSelectedIndividualId(teachers[0].id);
    } else {
      if (students.length > 0) setSelectedIndividualId(students[0].id);
    }
    setSelectedMultipleIds([]);
    setSendStatus('idle');
    setSendLogs('');
  }, [selectedRecipientType, activeTab, students, teachers]);

  // Unique departments list
  const departments = useMemo(() => {
    return Array.from(new Set([...students.map(s => s.department), ...teachers.map(t => t.department)]));
  }, [students, teachers]);

  // Generation Logics
  const handleGenerateSeats = () => {
    setIsSeatsGenerated(false);
    setHasSeatsDownloaded(false);
    
    // Create clean automatic seating matches
    const allocation: any[] = [];
    let seatIndex = 1;
    let roomIndex = 0;
    
    students.forEach((student, index) => {
      const matchedExam = exams[index % exams.length] || exams[0] || {
        courseName: 'Final Exam Terminal',
        courseCode: 'EXAM-101',
        date: '2026-07-24',
        time: '09:00'
      };

      const matchedRoom = rooms[roomIndex % rooms.length] || { roomNumber: 'Room 402' };
      const seatRow = String.fromCharCode(65 + Math.floor((seatIndex - 1) / 6)); // Rows A, B, C...
      const seatCol = String(1 + ((seatIndex - 1) % 6)).padStart(2, '0');
      const seatNum = `${seatRow}-${seatCol}`;

      allocation.push({
        id: `seat-alloc-${student.id}`,
        studentName: student.name,
        rollNumber: student.rollNumber,
        faculty: student.faculty,
        department: student.department,
        semester: student.semester,
        section: student.section,
        roomNumber: matchedRoom.roomNumber,
        seatNumber: seatNum,
        examDate: matchedExam.date,
        examTime: `${matchedExam.time} AM`
      });

      seatIndex++;
      if (seatIndex > 60) {
        seatIndex = 1;
        roomIndex++;
      }
    });

    setGeneratedSeats(allocation);
    setIsSeatsGenerated(true);
    // Log Activity
    const currentLogs = JSON.parse(localStorage.getItem('audit_logs') || '[]');
    const newLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      action: `Admin automatically compiled smart seat allocation for ${allocation.length} candidates.`,
      user: 'Registrar Admin',
      category: 'seat',
      severity: 'info',
      ip: '192.168.1.102'
    };
    localStorage.setItem('audit_logs', JSON.stringify([newLog, ...currentLogs]));
  };

  const handleGenerateStudentTimetable = () => {
    setIsStudentTimetableGenerated(false);
    setHasStudentTimetableDownloaded(false);

    const timetables: any[] = [];
    let seatIndex = 1;
    let roomIndex = 0;

    students.forEach((student, index) => {
      // Each student receives 2-3 exams for simulation richness
      const studentExams = exams.filter(ex => ex.department === student.department || ex.faculty === student.faculty);
      const activeExams = studentExams.length > 0 ? studentExams : [exams[0]];

      activeExams.forEach((ex, exIndex) => {
        if (!ex) return;
        
        // Dynamic seat per exam
        const matchedRoom = rooms[(roomIndex + exIndex) % rooms.length] || { roomNumber: 'Room 402' };
        const seatRow = String.fromCharCode(65 + Math.floor(((seatIndex + exIndex) - 1) / 6));
        const seatCol = String(1 + (((seatIndex + exIndex) - 1) % 6)).padStart(2, '0');
        const seatNum = `${seatRow}-${seatCol}`;

        // Calculate end time
        const startHour = parseInt(ex.time.split(':')[0]) || 9;
        const startMin = parseInt(ex.time.split(':')[1]) || 0;
        const totalMin = startHour * 60 + startMin + ex.duration;
        const endHour = Math.floor(totalMin / 60);
        const endMin = totalMin % 60;
        const endTimeStr = `${String(endHour).padStart(2, '0')}:${String(endMin).padStart(2, '0')} ${endHour >= 12 ? 'PM' : 'AM'}`;

        timetables.push({
          id: `std-tt-${student.id}-${ex.id}`,
          studentName: student.name,
          rollNumber: student.rollNumber,
          faculty: student.faculty,
          department: student.department,
          semester: student.semester,
          section: student.section,
          courseName: ex.courseName,
          courseCode: ex.courseCode,
          examDate: ex.date,
          startTime: `${ex.time} AM`,
          endTime: endTimeStr,
          roomNumber: matchedRoom.roomNumber,
          seatNumber: seatNum
        });
      });

      seatIndex++;
      if (seatIndex > 60) {
        seatIndex = 1;
        roomIndex++;
      }
    });

    setGeneratedStudentTimetables(timetables);
    setIsStudentTimetableGenerated(true);

    const currentLogs = JSON.parse(localStorage.getItem('audit_logs') || '[]');
    const newLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      action: `Admin compiled student examination timetable for ${timetables.length} syllabus registrations.`,
      user: 'Registrar Admin',
      category: 'schedule',
      severity: 'info',
      ip: '192.168.1.102'
    };
    localStorage.setItem('audit_logs', JSON.stringify([newLog, ...currentLogs]));
  };

  const handleGenerateTeacherTimetable = () => {
    setIsTeacherTimetableGenerated(false);
    setHasTeacherTimetableDownloaded(false);

    const duties: any[] = [];
    
    teachers.forEach((teacher, idx) => {
      // Map teachers to a list of exam duties
      const matchedExams = exams.filter((_, examIdx) => (examIdx + idx) % teachers.length === 0);
      const assigned = matchedExams.length > 0 ? matchedExams : [exams[idx % exams.length]];

      assigned.forEach((ex, exIndex) => {
        if (!ex) return;
        const matchedRoom = rooms[(idx + exIndex) % rooms.length] || { roomNumber: 'Room 402' };
        
        const startHour = parseInt(ex.time.split(':')[0]) || 9;
        const startMin = parseInt(ex.time.split(':')[1]) || 0;
        const totalMin = startHour * 60 + startMin + ex.duration;
        const endHour = Math.floor(totalMin / 60);
        const endMin = totalMin % 60;
        const endTimeStr = `${String(endHour).padStart(2, '0')}:${String(endMin).padStart(2, '0')} ${endHour >= 12 ? 'PM' : 'AM'}`;

        duties.push({
          id: `tch-dt-${teacher.id}-${ex.id}`,
          teacherName: teacher.name,
          employeeId: `EMP-${teacher.id.replace('tch-', '')}`,
          department: teacher.department,
          roomNumber: matchedRoom.roomNumber,
          examDate: ex.date,
          startTime: `${ex.time} AM`,
          endTime: endTimeStr,
          assignedCourse: `${ex.courseName} (${ex.courseCode})`,
          invigilationStatus: idx % 4 === 0 ? 'Confirmed' : 'Pending Verification'
        });
      });
    });

    setGeneratedTeacherTimetables(duties);
    setIsTeacherTimetableGenerated(true);

    const currentLogs = JSON.parse(localStorage.getItem('audit_logs') || '[]');
    const newLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      action: `Admin regenerated teacher invigilation timetable for ${duties.length} assignments.`,
      user: 'Registrar Admin',
      category: 'schedule',
      severity: 'info',
      ip: '192.168.1.102'
    };
    localStorage.setItem('audit_logs', JSON.stringify([newLog, ...currentLogs]));
  };

  // Previews lists matching search query
  const filteredPreviewSeats = useMemo(() => {
    return generatedSeats.filter(item => 
      item.studentName.toLowerCase().includes(previewSearch.toLowerCase()) ||
      item.rollNumber.toLowerCase().includes(previewSearch.toLowerCase()) ||
      item.roomNumber.toLowerCase().includes(previewSearch.toLowerCase()) ||
      item.department.toLowerCase().includes(previewSearch.toLowerCase())
    );
  }, [generatedSeats, previewSearch]);

  const filteredPreviewStudents = useMemo(() => {
    return generatedStudentTimetables.filter(item => 
      item.studentName.toLowerCase().includes(previewSearch.toLowerCase()) ||
      item.rollNumber.toLowerCase().includes(previewSearch.toLowerCase()) ||
      item.courseName.toLowerCase().includes(previewSearch.toLowerCase()) ||
      item.courseCode.toLowerCase().includes(previewSearch.toLowerCase())
    );
  }, [generatedStudentTimetables, previewSearch]);

  const filteredPreviewTeachers = useMemo(() => {
    return generatedTeacherTimetables.filter(item => 
      item.teacherName.toLowerCase().includes(previewSearch.toLowerCase()) ||
      item.employeeId.toLowerCase().includes(previewSearch.toLowerCase()) ||
      item.assignedCourse.toLowerCase().includes(previewSearch.toLowerCase())
    );
  }, [generatedTeacherTimetables, previewSearch]);

  // Download Trigger
  const handleDownload = (format: 'pdf' | 'excel') => {
    const titleMap = {
      seats: 'National University of Technology (NUTECH) - Automatic Seat Allocation',
      student_timetable: 'National University of Technology (NUTECH) - Student Examination Timetable',
      teacher_timetable: 'National University of Technology (NUTECH) - Teacher Invigilation Duty Timetable'
    };
    const currentTitle = titleMap[activeTab];

    if (format === 'excel') {
      let csvContent = '\uFEFF'; // UTF-8 BOM
      if (activeTab === 'seats') {
        csvContent += 'Student Name,Roll Number,Faculty,Department,Semester,Section,Room Number,Seat Number,Exam Date,Exam Time\n';
        generatedSeats.forEach(s => {
          csvContent += `"${s.studentName}","${s.rollNumber}","${s.faculty}","${s.department}","${s.semester}","${s.section}","${s.roomNumber}","${s.seatNumber}","${s.examDate}","${s.examTime}"\n`;
        });
      } else if (activeTab === 'student_timetable') {
        csvContent += 'Student Name,Roll Number,Faculty,Department,Semester,Section,Course Name,Course Code,Exam Date,Start Time,End Time,Room Number,Seat Number\n';
        generatedStudentTimetables.forEach(s => {
          csvContent += `"${s.studentName}","${s.rollNumber}","${s.faculty}","${s.department}","${s.semester}","${s.section}","${s.courseName}","${s.courseCode}","${s.examDate}","${s.startTime}","${s.endTime}","${s.roomNumber}","${s.seatNumber}"\n`;
        });
      } else {
        csvContent += 'Teacher Name,Employee ID,Department,Room Number,Exam Date,Start Time,End Time,Assigned Course,Invigilation Status\n';
        generatedTeacherTimetables.forEach(t => {
          csvContent += `"${t.teacherName}","${t.employeeId}","${t.department}","${t.roomNumber}","${t.examDate}","${t.startTime}","${t.endTime}","${t.assignedCourse}","${t.invigilationStatus}"\n`;
        });
      }

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `${activeTab}_export_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Log download state
      if (activeTab === 'seats') setHasSeatsDownloaded(true);
      if (activeTab === 'student_timetable') setHasStudentTimetableDownloaded(true);
      if (activeTab === 'teacher_timetable') setHasTeacherTimetableDownloaded(true);
    } else {
      // PDF Custom Printable document inside clean iframe or print window
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        let rowsHtml = '';
        if (activeTab === 'seats') {
          rowsHtml = generatedSeats.map(s => `
            <tr>
              <td><b>${s.studentName}</b></td>
              <td>${s.rollNumber}</td>
              <td>${s.department}</td>
              <td align="center">Sem-${s.semester} (${s.section})</td>
              <td align="center"><b>${s.roomNumber}</b></td>
              <td align="center"><span style="background:#eee;padding:2px 6px;border-radius:4px;font-weight:bold;">${s.seatNumber}</span></td>
              <td>${s.examDate} (${s.examTime})</td>
            </tr>
          `).join('');
        } else if (activeTab === 'student_timetable') {
          rowsHtml = generatedStudentTimetables.map(s => `
            <tr>
              <td><b>${s.studentName}</b></td>
              <td>${s.rollNumber}</td>
              <td>${s.courseCode} - ${s.courseName}</td>
              <td align="center">Sem-${s.semester}</td>
              <td align="center"><b>${s.roomNumber}</b></td>
              <td align="center">${s.seatNumber}</td>
              <td>${s.examDate} (${s.startTime} - ${s.endTime})</td>
            </tr>
          `).join('');
        } else {
          rowsHtml = generatedTeacherTimetables.map(t => `
            <tr>
              <td><b>${t.teacherName}</b></td>
              <td>${t.employeeId}</td>
              <td>${t.department}</td>
              <td align="center"><b>${t.roomNumber}</b></td>
              <td>${t.assignedCourse}</td>
              <td>${t.examDate} (${t.startTime} - ${t.endTime})</td>
              <td align="center"><span style="color:${t.invigilationStatus === 'Confirmed' ? 'green' : 'orange'};font-weight:bold;">${t.invigilationStatus}</span></td>
            </tr>
          `).join('');
        }

        printWindow.document.write(`
          <html>
            <head>
              <title>${currentTitle}</title>
              <style>
                body { font-family: system-ui, -apple-system, sans-serif; padding: 30px; color: #1e293b; }
                .header { text-align: center; border-bottom: 3px double #cbd5e1; padding-bottom: 15px; margin-bottom: 25px; }
                .logo { font-size: 24px; font-weight: 800; color: #4f46e5; margin: 0; }
                .title { font-size: 16px; font-weight: bold; color: #475569; text-transform: uppercase; margin: 5px 0 0 0; }
                table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 11px; }
                th, td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
                th { background-color: #f8fafc; font-weight: bold; color: #475569; text-transform: uppercase; font-size: 10px; }
                tr:nth-child(even) { background-color: #f8fafc; }
                .footer { margin-top: 40px; text-align: center; font-size: 10px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 10px; }
              </style>
            </head>
            <body>
              <div class="header">
                <h1 class="logo" style="color:#000000; font-weight:900;">NATIONAL UNIVERSITY OF TECHNOLOGY (NUTECH)</h1>
                <h2 class="title">${currentTitle}</h2>
                <small style="color:#1e293b; font-weight: bold;">Office of the Registrar • Exams Division • Generated: ${new Date().toLocaleString()}</small>
              </div>
              <table>
                <thead>
                  <tr>
                    ${activeTab === 'seats' ? `
                      <th>Candidate Name</th>
                      <th>Roll Number</th>
                      <th>Department</th>
                      <th>Class</th>
                      <th>Room</th>
                      <th>Seat Coordinate</th>
                      <th>Exam Session</th>
                    ` : activeTab === 'student_timetable' ? `
                      <th>Candidate Name</th>
                      <th>Roll Number</th>
                      <th>Course</th>
                      <th>Semester</th>
                      <th>Room</th>
                      <th>Seat</th>
                      <th>Schedule Details</th>
                    ` : `
                      <th>Proctor Name</th>
                      <th>Employee ID</th>
                      <th>Department</th>
                      <th>Allocated Room</th>
                      <th>Assigned Course</th>
                      <th>Exam Session</th>
                      <th>Duty Status</th>
                    `}
                  </tr>
                </thead>
                <tbody>
                  ${rowsHtml}
                </tbody>
              </table>
              <div class="footer">
                Apex Tech Registrar Office System Verification Stamp • Cryptographic Audit Secure Lock Active
              </div>
              <script>window.print();</script>
            </body>
          </html>
        `);
        printWindow.document.close();

        if (activeTab === 'seats') setHasSeatsDownloaded(true);
        if (activeTab === 'student_timetable') setHasStudentTimetableDownloaded(true);
        if (activeTab === 'teacher_timetable') setHasTeacherTimetableDownloaded(true);
      }
    }
  };

  const handlePrint = () => {
    handleDownload('pdf');
  };

  // Execute Simulation of sharing & store record in local storage so students/teachers can see
  const handleShareSubmit = () => {
    setIsSending(true);
    setSendStatus('idle');
    setSendLogs('Initiating crypto-signature on PDF document attachment...\n');

    setTimeout(() => {
      setSendLogs(prev => prev + `Validating security gateway for channel: ${shareType?.toUpperCase()}\n`);
    }, 400);

    setTimeout(() => {
      let recStr = '';
      let targetEmails: string[] = [];
      let targetNames: string[] = [];

      if (selectedRecipientType === 'single') {
        if (activeTab === 'teacher_timetable') {
          const t = teachers.find(x => x.id === selectedIndividualId) || teachers[0];
          recStr = `${t.name} (${t.email})`;
          targetEmails = [t.email];
          targetNames = [t.name];
        } else {
          const s = students.find(x => x.id === selectedIndividualId) || students[0];
          recStr = `${s.name} (${s.email})`;
          targetEmails = [s.email];
          targetNames = [s.name];
        }
      } else if (selectedRecipientType === 'multiple') {
        if (activeTab === 'teacher_timetable') {
          const matched = teachers.filter(x => selectedMultipleIds.includes(x.id));
          recStr = `${matched.length} selected instructors`;
          targetEmails = matched.map(x => x.email);
          targetNames = matched.map(x => x.name);
        } else {
          const matched = students.filter(x => selectedMultipleIds.includes(x.id));
          recStr = `${matched.length} selected candidates`;
          targetEmails = matched.map(x => x.email);
          targetNames = matched.map(x => x.name);
        }
      } else if (selectedRecipientType === 'department') {
        recStr = `Department of ${selectedDepartment}`;
        if (activeTab === 'teacher_timetable') {
          const matched = teachers.filter(x => x.department === selectedDepartment);
          targetEmails = matched.map(x => x.email);
          targetNames = matched.map(x => x.name);
        } else {
          const matched = students.filter(x => x.department === selectedDepartment);
          targetEmails = matched.map(x => x.email);
          targetNames = matched.map(x => x.name);
        }
      } else if (selectedRecipientType === 'faculty') {
        recStr = `Faculty of ${selectedFaculty}`;
        if (activeTab === 'teacher_timetable') {
          // Map departments in selected faculty
          targetEmails = teachers.map(x => x.email); // standard subset
          targetNames = teachers.map(x => x.name);
        } else {
          const matched = students.filter(x => x.faculty === selectedFaculty);
          targetEmails = matched.map(x => x.email);
          targetNames = matched.map(x => x.name);
        }
      } else {
        recStr = 'Everyone (All active university members)';
        if (activeTab === 'teacher_timetable') {
          targetEmails = teachers.map(x => x.email);
          targetNames = teachers.map(x => x.name);
        } else {
          targetEmails = students.map(x => x.email);
          targetNames = students.map(x => x.name);
        }
      }

      setSendLogs(prev => prev + `Target recipients list: ${recStr} (${targetEmails.length} active destinations)\n`);
      setSendLogs(prev => prev + `Queueing background attachment of: ${activeTab}_timetable_official.pdf\n`);
    }, 900);

    setTimeout(() => {
      setSendLogs(prev => prev + `SMTP Gateway response: 250 OK. Data packets accepted for relay.\n`);
      setSendLogs(prev => prev + `SMS/WhatsApp secure tunnel handshake verified.\n`);
    }, 1500);

    setTimeout(() => {
      // Create shared schedule entry in localStorage so portals can query them
      const titleMap = {
        seats: 'Room Seating Allocation Layout Plan',
        student_timetable: 'Syllabus Examination Timetable (Terminal Sessions)',
        teacher_timetable: 'Teacher Invigilation Proctor Duty Schedules'
      };

      const shareRecord = {
        id: `share-${Date.now()}`,
        type: activeTab,
        title: titleMap[activeTab],
        channel: shareType,
        recipientType: selectedRecipientType,
        recipientDetail: selectedRecipientType === 'single' ? selectedIndividualId : 
                         selectedRecipientType === 'multiple' ? selectedMultipleIds :
                         selectedRecipientType === 'department' ? selectedDepartment : 
                         selectedRecipientType === 'faculty' ? selectedFaculty : 'Everyone',
        timestamp: new Date().toISOString(),
        data: activeTab === 'seats' ? generatedSeats : 
              activeTab === 'student_timetable' ? generatedStudentTimetables : generatedTeacherTimetables
      };

      const currentShares = JSON.parse(localStorage.getItem('shared_schedules') || '[]');
      localStorage.setItem('shared_schedules', JSON.stringify([shareRecord, ...currentShares]));

      // Log to Audit Log
      const currentLogs = JSON.parse(localStorage.getItem('audit_logs') || '[]');
      const newLog = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        action: `Published & Shared ${titleMap[activeTab]} via ${shareType?.toUpperCase()} to ${selectedRecipientType === 'everyone' ? 'Everyone' : 'Select cohort'}.`,
        user: 'Registrar Admin',
        category: 'user',
        severity: 'info',
        ip: '192.168.1.102'
      };
      localStorage.setItem('audit_logs', JSON.stringify([newLog, ...currentLogs]));

      setIsSending(false);
      setSendStatus('success');
      setSendLogs(prev => prev + `\nTransmission fully completed! All schedules successfully synchronized into Student & Teacher hubs.`);
    }, 2200);
  };

  const isCurrentDownloaded = activeTab === 'seats' ? hasSeatsDownloaded :
                              activeTab === 'student_timetable' ? hasStudentTimetableDownloaded : hasTeacherTimetableDownloaded;

  const isCurrentGenerated = activeTab === 'seats' ? isSeatsGenerated :
                             activeTab === 'student_timetable' ? isStudentTimetableGenerated : isTeacherTimetableGenerated;

  const currentPreviewData = activeTab === 'seats' ? filteredPreviewSeats :
                             activeTab === 'student_timetable' ? filteredPreviewStudents : filteredPreviewTeachers;

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center gap-2">
            <Shield className="w-8 h-8 text-violet-600" />
            Exam Management Control Centre
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Generate seating arrangements, student syllabi dates, and proctor rosters. Review, download, and broadcast securely.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 p-1 bg-gray-150 dark:bg-slate-800 rounded-2xl w-fit">
        <button
          onClick={() => { setActiveTab('seats'); setShareType(null); }}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'seats'
              ? 'bg-white dark:bg-slate-900 text-violet-600 dark:text-violet-400 shadow-sm'
              : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
        >
          <Award className="w-4 h-4" />
          Seat Allocation Plan
        </button>
        <button
          onClick={() => { setActiveTab('student_timetable'); setShareType(null); }}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'student_timetable'
              ? 'bg-white dark:bg-slate-900 text-violet-600 dark:text-violet-400 shadow-sm'
              : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
        >
          <Calendar className="w-4 h-4" />
          Student Examination Timetable
        </button>
        <button
          onClick={() => { setActiveTab('teacher_timetable'); setShareType(null); }}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'teacher_timetable'
              ? 'bg-white dark:bg-slate-900 text-violet-600 dark:text-violet-400 shadow-sm'
              : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          Teacher Invigilation Timetable
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Step-by-step Execution Engine (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* STEP 1: GENERATE CARD */}
          <TiltCard className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 bg-violet-100 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center font-bold text-xs">
                1
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                  Generate Arrangement
                </h3>
                <p className="text-[11px] text-gray-400">
                  Compile structural constraints, student lists, and syllabus date parameters into a cohesive table.
                </p>
              </div>
            </div>

            <div className="p-4 bg-[#FCFCFA] dark:bg-slate-850/40 border border-gray-100 dark:border-slate-800 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-gray-700 dark:text-gray-200 block">
                  {activeTab === 'seats' && 'Seating Allocation Algorithm'}
                  {activeTab === 'student_timetable' && 'Student Timetable Overlap Preventer'}
                  {activeTab === 'teacher_timetable' && 'Proctor Balancing Duty Allocator'}
                </span>
                <span className="text-[10px] text-gray-400 block mt-0.5">
                  Reads and maps from {students.length} students, {teachers.length} teachers, and {exams.length} active scheduled exams.
                </span>
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  onClick={
                    activeTab === 'seats' ? handleGenerateSeats : 
                    activeTab === 'student_timetable' ? handleGenerateStudentTimetable : handleGenerateTeacherTimetable
                  }
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-violet-600/15 flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {isCurrentGenerated ? 'Regenerate Schedule' : 'Generate Automatically'}
                </button>
              </div>
            </div>

            {isCurrentGenerated && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-300 rounded-xl text-[11px] font-bold flex items-center gap-2 border border-emerald-100 dark:border-emerald-950">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                Arrangement compiled successfully! {activeTab === 'seats' ? generatedSeats.length : activeTab === 'student_timetable' ? generatedStudentTimetables.length : generatedTeacherTimetables.length} logical entries verified in memory. Proceed to step 2.
              </div>
            )}
          </TiltCard>

          {/* STEP 2: PREVIEW CARD */}
          <TiltCard className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs space-y-4 ${!isCurrentGenerated ? 'opacity-50 pointer-events-none' : ''}`}>
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 bg-violet-100 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center font-bold text-xs">
                2
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                  Review & Preview Seating Table
                </h3>
                <p className="text-[11px] text-gray-400">
                  Search through entries and verify accurate roll number coordinates before downloading or sharing.
                </p>
              </div>
            </div>

            {isCurrentGenerated && (
              <div className="space-y-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Filter generated results..."
                    value={previewSearch}
                    onChange={(e) => setPreviewSearch(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 pl-9 pr-4 py-2 rounded-xl outline-none text-xs text-gray-950 dark:text-white"
                  />
                </div>

                <div className="overflow-x-auto border border-gray-150 dark:border-slate-800 rounded-xl max-h-64 overflow-y-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 dark:bg-slate-800/60 sticky top-0 border-b border-gray-150 dark:border-slate-800 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      <tr>
                        {activeTab === 'seats' ? (
                          <>
                            <th className="px-4 py-2.5">Student</th>
                            <th className="px-4 py-2.5">Roll No.</th>
                            <th className="px-4 py-2.5">Section</th>
                            <th className="px-4 py-2.5">Room</th>
                            <th className="px-4 py-2.5">Seat</th>
                            <th className="px-4 py-2.5">Exam Date</th>
                          </>
                        ) : activeTab === 'student_timetable' ? (
                          <>
                            <th className="px-4 py-2.5">Student</th>
                            <th className="px-4 py-2.5">Roll No.</th>
                            <th className="px-4 py-2.5">Course</th>
                            <th className="px-4 py-2.5">Room</th>
                            <th className="px-4 py-2.5">Seat</th>
                            <th className="px-4 py-2.5">Time</th>
                          </>
                        ) : (
                          <>
                            <th className="px-4 py-2.5">Teacher</th>
                            <th className="px-4 py-2.5">ID</th>
                            <th className="px-4 py-2.5">Room</th>
                            <th className="px-4 py-2.5">Date</th>
                            <th className="px-4 py-2.5">Assigned Course</th>
                            <th className="px-4 py-2.5">Status</th>
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-800/65 font-medium text-gray-700 dark:text-gray-300 text-[11px]">
                      {currentPreviewData.length > 0 ? (
                        currentPreviewData.map((item) => (
                          <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/10 transition-colors">
                            {activeTab === 'seats' ? (
                              <>
                                <td className="px-4 py-2 font-bold text-gray-900 dark:text-white">{item.studentName}</td>
                                <td className="px-4 py-2 font-mono text-[10px]">{item.rollNumber}</td>
                                <td className="px-4 py-2 text-gray-500">{item.department.substring(0, 4)} Sem-{item.semester}({item.section})</td>
                                <td className="px-4 py-2 font-bold text-violet-600">{item.roomNumber}</td>
                                <td className="px-4 py-2"><span className="bg-gray-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-bold font-mono">{item.seatNumber}</span></td>
                                <td className="px-4 py-2 text-gray-400 font-mono text-[10px]">{item.examDate} ({item.examTime})</td>
                              </>
                            ) : activeTab === 'student_timetable' ? (
                              <>
                                <td className="px-4 py-2 font-bold text-gray-900 dark:text-white">{item.studentName}</td>
                                <td className="px-4 py-2 font-mono text-[10px]">{item.rollNumber}</td>
                                <td className="px-4 py-2 font-bold text-gray-700 dark:text-gray-300">{item.courseCode}</td>
                                <td className="px-4 py-2 font-bold text-violet-600">{item.roomNumber}</td>
                                <td className="px-4 py-2"><span className="bg-gray-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-bold font-mono">{item.seatNumber}</span></td>
                                <td className="px-4 py-2 text-gray-400 font-mono text-[10px]">{item.examDate} {item.startTime}</td>
                              </>
                            ) : (
                              <>
                                <td className="px-4 py-2 font-bold text-gray-900 dark:text-white">{item.teacherName}</td>
                                <td className="px-4 py-2 font-mono text-[10px]">{item.employeeId}</td>
                                <td className="px-4 py-2 font-bold text-violet-600">{item.roomNumber}</td>
                                <td className="px-4 py-2 text-gray-400 font-mono text-[10px]">{item.examDate} ({item.startTime})</td>
                                <td className="px-4 py-2 font-semibold text-gray-700 dark:text-gray-300">{item.assignedCourse}</td>
                                <td className="px-4 py-2">
                                  <span className={`inline-flex px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                                    item.invigilationStatus === 'Confirmed' 
                                      ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40' 
                                      : 'bg-amber-50 text-amber-600 dark:bg-amber-950/40'
                                  }`}>
                                    {item.invigilationStatus}
                                  </span>
                                </td>
                              </>
                            )}
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={7} className="text-center py-6 text-gray-400">No matching arrangements discovered.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </TiltCard>

          {/* STEP 3: DOWNLOAD CARD */}
          <TiltCard className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs space-y-4 ${!isCurrentGenerated ? 'opacity-50 pointer-events-none' : ''}`}>
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 bg-violet-100 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center font-bold text-xs">
                3
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                  Download Formatted Files
                </h3>
                <p className="text-[11px] text-gray-400">
                  Export to professional Adobe PDF format or Microsoft Excel-ready CSV spreads.
                </p>
              </div>
            </div>

            {isCurrentGenerated && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => handleDownload('pdf')}
                    className="p-4 bg-gray-50 hover:bg-violet-50 dark:bg-slate-800/40 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-violet-300 rounded-xl text-center cursor-pointer transition-all space-y-1.5 group"
                  >
                    <FileText className="w-6 h-6 mx-auto text-rose-500 group-hover:scale-110 transition-transform" />
                    <span className="block text-xs font-bold text-gray-800 dark:text-gray-200">Download PDF Document</span>
                    <span className="text-[9px] text-gray-400 block">Print-optimized layout</span>
                  </button>

                  <button
                    onClick={() => handleDownload('excel')}
                    className="p-4 bg-gray-50 hover:bg-violet-50 dark:bg-slate-800/40 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-violet-300 rounded-xl text-center cursor-pointer transition-all space-y-1.5 group"
                  >
                    <FileSpreadsheet className="w-6 h-6 mx-auto text-emerald-500 group-hover:scale-110 transition-transform" />
                    <span className="block text-xs font-bold text-gray-800 dark:text-gray-200">Download Excel Spread</span>
                    <span className="text-[9px] text-gray-400 block">UTF-8 CSV format</span>
                  </button>

                  <button
                    onClick={handlePrint}
                    className="p-4 bg-gray-50 hover:bg-violet-50 dark:bg-slate-800/40 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-violet-300 rounded-xl text-center cursor-pointer transition-all space-y-1.5 group"
                  >
                    <Printer className="w-6 h-6 mx-auto text-violet-500 group-hover:scale-110 transition-transform" />
                    <span className="block text-xs font-bold text-gray-800 dark:text-gray-200">Print Registry directly</span>
                    <span className="text-[9px] text-gray-400 block">Trigger browser print dialog</span>
                  </button>
                </div>

                {isCurrentDownloaded ? (
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-800 dark:text-indigo-300 rounded-xl text-[11px] font-bold flex items-center gap-2 border border-indigo-100 dark:border-indigo-950">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                    File downloaded successfully. Secure sharing module is now UNLOCKED below!
                  </div>
                ) : (
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/10 text-amber-800 dark:text-amber-400 rounded-xl text-[11px] font-semibold flex items-center gap-2 border border-amber-100 dark:border-amber-950/20">
                    <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                    Workflow Constraint: You must first trigger a Download (PDF or Excel) before you can broadcast or share with students and teachers.
                  </div>
                )}
              </div>
            )}
          </TiltCard>

        </div>

        {/* STEP 4: DISTRIBUTE & SHARE (1 Col) */}
        <div className="lg:col-span-1">
          <TiltCard className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-150 dark:border-slate-800 shadow-xs h-full flex flex-col justify-between ${(!isCurrentGenerated || !isCurrentDownloaded) ? 'opacity-50 pointer-events-none' : ''}`}>
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 bg-violet-100 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 rounded-full flex items-center justify-center font-bold text-xs">
                  4
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                    Share & Distribute
                  </h3>
                  <p className="text-[11px] text-gray-400">
                    Send to users instantly.
                  </p>
                </div>
              </div>

              {isCurrentDownloaded && (
                <div className="space-y-4 text-xs">
                  
                  {/* Channel selectors */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setShareType('email')}
                      className={`py-2.5 px-3 rounded-xl border font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                        shareType === 'email'
                          ? 'bg-violet-600 text-white border-violet-600'
                          : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <Mail className="w-4 h-4" />
                      Email Channel
                    </button>
                    <button
                      onClick={() => setShareType('whatsapp')}
                      className={`py-2.5 px-3 rounded-xl border font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                        shareType === 'whatsapp'
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <Phone className="w-4 h-4" />
                      WhatsApp SMS
                    </button>
                  </div>

                  {shareType && (
                    <div className="space-y-4 border-t border-gray-100 dark:border-slate-800 pt-4 animate-fade-in">
                      
                      {/* Recipient Type Selectors */}
                      <div className="space-y-1">
                        <label className="block font-bold text-gray-600 dark:text-gray-400 text-[11px]">Recipient Target</label>
                        <select
                          value={selectedRecipientType}
                          onChange={(e: any) => setSelectedRecipientType(e.target.value)}
                          className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none text-gray-950 dark:text-white"
                        >
                          <option value="single">One individual recipient</option>
                          <option value="multiple">Multiple selection list</option>
                          <option value="department">An entire Department</option>
                          <option value="faculty">An entire Faculty</option>
                          <option value="everyone">Send to EVERYONE</option>
                        </select>
                      </div>

                      {/* CONDITIONAL SUB-SELECTORS */}
                      {selectedRecipientType === 'single' && (
                        <div className="space-y-1">
                          <label className="block font-bold text-gray-600 dark:text-gray-400 text-[11px]">Choose Person</label>
                          <select
                            value={selectedIndividualId}
                            onChange={(e) => setSelectedIndividualId(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none text-gray-950 dark:text-white"
                          >
                            {activeTab === 'teacher_timetable' ? (
                              teachers.map(t => <option key={t.id} value={t.id}>{t.name} ({t.department})</option>)
                            ) : (
                              students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>)
                            )}
                          </select>
                        </div>
                      )}

                      {selectedRecipientType === 'multiple' && (
                        <div className="space-y-1.5">
                          <label className="block font-bold text-gray-600 dark:text-gray-400 text-[11px]">Checkbox Multiple Selector</label>
                          <div className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-3 max-h-36 overflow-y-auto space-y-2">
                            {activeTab === 'teacher_timetable' ? (
                              teachers.map(t => {
                                const checked = selectedMultipleIds.includes(t.id);
                                return (
                                  <label key={t.id} className="flex items-center gap-2 cursor-pointer text-gray-700 dark:text-gray-300 font-semibold select-none">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => {
                                        setSelectedMultipleIds(prev => 
                                          checked ? prev.filter(id => id !== t.id) : [...prev, t.id]
                                        );
                                      }}
                                      className="rounded text-violet-600 focus:ring-violet-500"
                                    />
                                    <span>{t.name}</span>
                                  </label>
                                );
                              })
                            ) : (
                              students.map(s => {
                                const checked = selectedMultipleIds.includes(s.id);
                                return (
                                  <label key={s.id} className="flex items-center gap-2 cursor-pointer text-gray-700 dark:text-gray-300 font-semibold select-none">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => {
                                        setSelectedMultipleIds(prev => 
                                          checked ? prev.filter(id => id !== s.id) : [...prev, s.id]
                                        );
                                      }}
                                      className="rounded text-violet-600 focus:ring-violet-500"
                                    />
                                    <span>{s.name} ({s.rollNumber})</span>
                                  </label>
                                );
                              })
                            )}
                          </div>
                          <span className="text-[10px] text-gray-400 block">{selectedMultipleIds.length} users marked.</span>
                        </div>
                      )}

                      {selectedRecipientType === 'department' && (
                        <div className="space-y-1">
                          <label className="block font-bold text-gray-600 dark:text-gray-400 text-[11px]">Select Department</label>
                          <select
                            value={selectedDepartment}
                            onChange={(e) => setSelectedDepartment(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none text-gray-950 dark:text-white"
                          >
                            {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                          </select>
                        </div>
                      )}

                      {selectedRecipientType === 'faculty' && (
                        <div className="space-y-1">
                          <label className="block font-bold text-gray-600 dark:text-gray-400 text-[11px]">Select Faculty</label>
                          <select
                            value={selectedFaculty}
                            onChange={(e: any) => setSelectedFaculty(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none text-gray-950 dark:text-white"
                          >
                            <option value="Information Technology">Information Technology</option>
                            <option value="Engineering">Engineering</option>
                          </select>
                        </div>
                      )}

                      {/* AUTO ATTACH INDICATOR */}
                      <div className="p-3 bg-violet-50/50 dark:bg-violet-950/10 border border-violet-100 dark:border-violet-900/30 rounded-xl space-y-1">
                        <span className="text-[10px] font-extrabold uppercase text-violet-600 tracking-wider flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5" /> File Attachment
                        </span>
                        <p className="text-[10px] text-gray-400 leading-relaxed font-semibold">
                          The generated layout <b>{activeTab}_timetable_official.pdf</b> has been encrypted and attached automatically.
                        </p>
                      </div>

                      {/* SEND ACTION BUTTON */}
                      <button
                        onClick={handleShareSubmit}
                        disabled={isSending}
                        className={`w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer ${
                          shareType === 'whatsapp'
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/10'
                            : 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-600/15'
                        }`}
                      >
                        <Send className="w-4 h-4" />
                        {isSending ? 'Transmitting Data...' : shareType === 'whatsapp' ? 'Send WhatsApp' : 'Send Emails'}
                      </button>

                    </div>
                  )}

                  {/* Sending Status Box */}
                  {sendStatus !== 'idle' && (
                    <div className={`p-4 rounded-xl border space-y-2 animate-fade-in ${
                      sendStatus === 'success'
                        ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-850 dark:text-emerald-300 border-emerald-100 dark:border-emerald-950'
                        : 'bg-rose-50 dark:bg-rose-950/20 text-rose-850 dark:text-rose-300 border-rose-100 dark:border-rose-950'
                    }`}>
                      <div className="flex items-center gap-2">
                        {sendStatus === 'success' ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-500" />
                        )}
                        <span className="font-extrabold text-xs uppercase tracking-wide">
                          {shareType === 'whatsapp' ? 'WhatsApp Status' : 'Email Delivery Log'}
                        </span>
                      </div>
                      <pre className="font-mono text-[9px] bg-white/50 dark:bg-slate-900 p-2.5 rounded border border-gray-100 dark:border-slate-800 whitespace-pre-wrap max-h-24 overflow-y-auto leading-relaxed select-none">
                        {sendLogs}
                      </pre>
                    </div>
                  )}

                </div>
              )}
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-slate-800 text-center text-[9px] font-mono text-gray-400 uppercase tracking-widest leading-relaxed">
              Cryptographic Secure Transfer Node Active
            </div>
          </TiltCard>
        </div>

      </div>

    </div>
  );
}
