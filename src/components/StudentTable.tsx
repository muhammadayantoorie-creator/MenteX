import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, ArrowUpDown, ChevronLeft, ChevronRight, 
  Trash2, FileText, Download, QrCode, Plus, UserPlus, 
  X, Check, AlertCircle, FileSpreadsheet, Scan
} from 'lucide-react';
import { Student, FacultyType } from '../types';
import { DEPARTMENTS } from '../data';
import { QRModal } from './QRModal';
import { QRScannerModal } from './QRScannerModal';
import AdmitCardModal from './AdmitCardModal';

interface StudentTableProps {
  students: Student[];
  onAddStudent: (newStudent: Student) => void;
  onBulkDelete: (idsToDelete: string[]) => void;
}

export default function StudentTable({ students, onAddStudent, onBulkDelete }: StudentTableProps) {
  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [facultyFilter, setFacultyFilter] = useState<string>('All');
  const [deptFilter, setDeptFilter] = useState<string>('All');
  const [semesterFilter, setSemesterFilter] = useState<string>('All');
  const [sortField, setSortField] = useState<keyof Student>('rollNumber');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Selection states for Bulk Operations
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals / Overlays
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showScannerModal, setShowScannerModal] = useState(false);
  const [activeQrCodeStudent, setActiveQrCodeStudent] = useState<Student | null>(null);
  const [activeAdmitCardStudent, setActiveAdmitCardStudent] = useState<Student | null>(null);

  // New Student input states
  const [newRoll, setNewRoll] = useState('');
  const [newName, setNewName] = useState('');
  const [newFaculty, setNewFaculty] = useState<FacultyType>('Information Technology');
  const [newDept, setNewDept] = useState('Software Engineering');
  const [newSemester, setNewSemester] = useState(4);
  const [newSection, setNewSection] = useState('A');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newIsDisabled, setNewIsDisabled] = useState(false);
  const [newIsLeftHanded, setNewIsLeftHanded] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Department choices depending on Faculty
  const filteredDeptChoices = useMemo(() => {
    return DEPARTMENTS.filter(d => d.faculty === newFaculty);
  }, [newFaculty]);

  // Handle faculty toggle inside New Student form to auto-update department
  const handleNewFacultyChange = (fac: FacultyType) => {
    setNewFaculty(fac);
    const firstDept = DEPARTMENTS.find(d => d.faculty === fac);
    if (firstDept) {
      setNewDept(firstDept.name);
    }
  };

  // Sorting handler
  const handleSort = (field: keyof Student) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Apply filters, searches, and sorts
  const filteredAndSortedStudents = useMemo(() => {
    let result = [...students];

    // Search
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.rollNumber.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query)
      );
    }

    // Faculty filter
    if (facultyFilter !== 'All') {
      result = result.filter(s => s.faculty === facultyFilter);
    }

    // Department filter
    if (deptFilter !== 'All') {
      result = result.filter(s => s.department === deptFilter);
    }

    // Semester filter
    if (semesterFilter !== 'All') {
      result = result.filter(s => s.semester.toString() === semesterFilter);
    }

    // Sort
    result.sort((a, b) => {
      let aVal = a[sortField] ?? '';
      let bVal = b[sortField] ?? '';

      if (typeof aVal === 'string') {
        return sortDirection === 'asc' 
          ? aVal.localeCompare(bVal as string)
          : (bVal as string).localeCompare(aVal);
      } else {
        // numbers
        return sortDirection === 'asc'
          ? (aVal as number) - (bVal as number)
          : (bVal as number) - (aVal as number);
      }
    });

    return result;
  }, [students, searchQuery, facultyFilter, deptFilter, semesterFilter, sortField, sortDirection]);

  // Pagination slice
  const totalPages = Math.ceil(filteredAndSortedStudents.length / itemsPerPage) || 1;
  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedStudents.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedStudents, currentPage]);

  // Toggle selection
  const handleSelectRow = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === paginatedStudents.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedStudents.map(s => s.id));
    }
  };

  // Bulk Delete
  const handleBulkDeleteSubmit = () => {
    if (selectedIds.length === 0) return;
    onBulkDelete(selectedIds);
    setSelectedIds([]);
  };

  // Add Student submission
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newStudentObj: Student = {
      id: `std-${Date.now()}`,
      rollNumber: newRoll || `FA26-B${newDept.slice(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      name: newName,
      faculty: newFaculty,
      department: newDept,
      semester: Number(newSemester),
      section: newSection,
      email: newEmail || `${newName.toLowerCase().replace(/\s+/g, '.')}@university.edu`,
      phone: newPhone || '+1 (555) 012-3456',
      status: 'Active',
      qrCodeData: `STUDENT:${newRoll}|${newDept}|ROOM:TBD|SEAT:TBD`,
      isDisabled: newIsDisabled,
      isLeftHanded: newIsLeftHanded
    };

    onAddStudent(newStudentObj);
    setShowAddModal(false);
    
    // Clear form
    setNewRoll('');
    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setNewIsDisabled(false);
    setNewIsLeftHanded(false);
  };

  // Export triggers
  const triggerExport = (format: 'pdf' | 'excel') => {
    alert(`Exporting ${filteredAndSortedStudents.length} student records as ${format.toUpperCase()}...`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header and top tools */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Student Directory</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage institutional student details, registers, and authentication barcodes.</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button 
            type="button"
            onClick={() => setShowScannerModal(true)}
            className="px-4 py-2 text-xs font-bold text-orange-950 dark:text-orange-200 bg-orange-100/80 dark:bg-orange-950/50 border border-orange-300 dark:border-orange-800 hover:bg-orange-200/80 rounded-xl transition-all flex items-center gap-2 shadow-xs cursor-pointer"
          >
            <Scan className="w-4 h-4 text-orange-600 dark:text-orange-400" />
            QR Gate Scanner
          </button>
          <button 
            onClick={() => setShowImportModal(true)}
            className="px-4 py-2 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-750 rounded-xl transition-all flex items-center gap-2 shadow-sm"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
            Bulk Import
          </button>
          <button 
            onClick={() => triggerExport('pdf')}
            className="px-4 py-2 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-750 rounded-xl transition-all flex items-center gap-2 shadow-sm"
          >
            <FileText className="w-4 h-4 text-rose-500" />
            PDF Register
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-all flex items-center gap-1.5 shadow-md shadow-violet-600/15 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            Add Student
          </button>
        </div>
      </div>

      {/* Control Filters Area */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Search box */}
          <div className="relative col-span-1 md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by name, roll number, or institutional email..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full pl-9 pr-4 py-2.5 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-violet-500/10 focus:border-violet-500 outline-none text-gray-950 dark:text-white transition-all"
            />
          </div>

          {/* Faculty filter */}
          <div className="relative">
            <select
              value={facultyFilter}
              onChange={(e) => { setFacultyFilter(e.target.value); setDeptFilter('All'); setCurrentPage(1); }}
              className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-xs text-gray-700 dark:text-gray-300 focus:outline-none"
            >
              <option value="All">All Faculties</option>
              <option value="Engineering">Engineering</option>
              <option value="Information Technology">Information Technology</option>
            </select>
          </div>

          {/* Semester filter */}
          <div className="relative">
            <select
              value={semesterFilter}
              onChange={(e) => { setSemesterFilter(e.target.value); setCurrentPage(1); }}
              className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-xs text-gray-700 dark:text-gray-300 focus:outline-none"
            >
              <option value="All">All Semesters</option>
              {[1,2,3,4,5,6,7,8].map(s => (
                <option key={s} value={s.toString()}>Semester {s}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Dynamic Department Selection filter depends on chosen Faculty */}
        {facultyFilter !== 'All' && (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-50 dark:border-slate-800/80">
            <span className="text-[11px] font-bold text-gray-400 uppercase self-center mr-2">Departments:</span>
            <button
              onClick={() => { setDeptFilter('All'); setCurrentPage(1); }}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                deptFilter === 'All' 
                  ? 'bg-violet-600 text-white shadow-sm' 
                  : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-slate-750'
              }`}
            >
              All
            </button>
            {DEPARTMENTS.filter(d => d.faculty === facultyFilter).map(dept => (
              <button
                key={dept.id}
                onClick={() => { setDeptFilter(dept.name); setCurrentPage(1); }}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  deptFilter === dept.name 
                    ? 'bg-violet-600 text-white shadow-sm' 
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-slate-750'
                }`}
              >
                {dept.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bulk actions status panel */}
      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between p-4 bg-violet-50 dark:bg-violet-950/20 rounded-xl border border-violet-200/30 text-xs animate-fade-in">
          <div className="flex items-center gap-2 font-semibold text-violet-800 dark:text-violet-300">
            <Check className="w-4 h-4 text-violet-600" />
            <span>{selectedIds.length} students selected for bulk processing</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleBulkDeleteSubmit}
              className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Bulk Delete
            </button>
            <button
              onClick={() => setSelectedIds([])}
              className="px-3 py-1.5 text-gray-500 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-slate-800 rounded-lg transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Main Student Register Grid/Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 dark:bg-slate-800/40 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider select-none border-b border-gray-100 dark:border-slate-800/80">
              <tr>
                <th className="px-6 py-4 w-12 text-center">
                  <input 
                    type="checkbox" 
                    checked={selectedIds.length === paginatedStudents.length && paginatedStudents.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-violet-600 focus:ring-violet-500 w-4 h-4"
                  />
                </th>
                <th className="px-6 py-4 cursor-pointer hover:bg-gray-100/50 dark:hover:bg-slate-800/50" onClick={() => handleSort('rollNumber')}>
                  <div className="flex items-center gap-1.5">
                    Roll Number
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th className="px-6 py-4 cursor-pointer hover:bg-gray-100/50 dark:hover:bg-slate-800/50" onClick={() => handleSort('name')}>
                  <div className="flex items-center gap-1.5">
                    Student Details
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th className="px-6 py-4">Faculty / Department</th>
                <th className="px-6 py-4 w-28 text-center cursor-pointer hover:bg-gray-100/50 dark:hover:bg-slate-800/50" onClick={() => handleSort('semester')}>
                  <div className="flex items-center gap-1.5 justify-center">
                    Semester
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th className="px-6 py-4 text-center">Section</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 w-16 text-center">QR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800/50 text-sm">
              {paginatedStudents.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-400 dark:text-gray-500">
                    <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    No registered students match your filter criteria.
                  </td>
                </tr>
              ) : (
                paginatedStudents.map((s) => {
                  const isSelected = selectedIds.includes(s.id);
                  return (
                    <tr 
                      key={s.id}
                      className={`hover:bg-gray-50/50 dark:hover:bg-slate-800/25 transition-colors ${
                        isSelected ? 'bg-violet-50/20 dark:bg-violet-950/5' : ''
                      }`}
                    >
                      <td className="px-6 py-4 text-center">
                        <input 
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectRow(s.id)}
                          className="rounded border-gray-300 text-violet-600 focus:ring-violet-500 w-4 h-4"
                        />
                      </td>
                      <td className="px-6 py-4 font-mono text-xs font-bold text-gray-900 dark:text-white">
                        {s.rollNumber}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={s.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${s.name}`}
                            alt={s.name}
                            referrerPolicy="no-referrer"
                            className="w-9 h-9 rounded-full object-cover border border-gray-100 dark:border-slate-800"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-gray-900 dark:text-white block">{s.name}</span>
                              {s.isDisabled && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-amber-50 dark:bg-amber-950/40 text-amber-600 border border-amber-200/50">
                                  Disabled
                                </span>
                              )}
                              {s.isLeftHanded && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-blue-50 dark:bg-blue-950/40 text-blue-600 border border-blue-200/50">
                                  Left-Handed
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-gray-400 dark:text-gray-500">{s.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="block font-semibold text-gray-800 dark:text-gray-200">{s.department}</span>
                        <span className="text-xs text-gray-400">{s.faculty}</span>
                      </td>
                      <td className="px-6 py-4 text-center font-bold text-gray-700 dark:text-gray-300">
                        S-{s.semester}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded font-bold text-xs">
                          {s.section}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          s.status === 'Active' 
                            ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400' 
                            : 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400'
                        }`}>
                          {s.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button 
                            onClick={() => setActiveAdmitCardStudent(s)}
                            className="p-1.5 text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                            title="View / Generate Official Admit Card"
                          >
                            <FileText className="w-4 h-4 text-violet-500" />
                          </button>
                          <button 
                            onClick={() => setActiveQrCodeStudent(s)}
                            className="p-1.5 text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                            title="Generate Barcode / QR Code"
                          >
                            <QrCode className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination controls */}
        <div className="p-4 bg-gray-50 dark:bg-slate-800/20 border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
          <span className="text-gray-500 dark:text-gray-400">
            Showing <span className="font-bold">{paginatedStudents.length}</span> of <span className="font-bold">{filteredAndSortedStudents.length}</span> students
          </span>
          <div className="flex items-center gap-1.5">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className="p-2 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-white dark:hover:bg-slate-800 disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 font-semibold text-gray-700 dark:text-gray-300">
              Page {currentPage} of {totalPages}
            </span>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="p-2 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-white dark:hover:bg-slate-800 disabled:opacity-40 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Overlay modal 1: Add Student */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full border border-gray-200 dark:border-slate-800 p-6 shadow-2xl relative animate-fade-in">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Register New Student</h2>
            
            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Full Name</label>
                <input 
                  type="text" required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Muhammad Ahmad"
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Roll Number</label>
                  <input 
                    type="text" value={newRoll} onChange={(e) => setNewRoll(e.target.value)} placeholder="e.g. FA23-BSE-042"
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Faculty</label>
                  <select 
                    value={newFaculty} onChange={(e: any) => handleNewFacultyChange(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Information Technology">Information Technology</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Department</label>
                  <select 
                    value={newDept} onChange={(e) => setNewDept(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none"
                  >
                    {filteredDeptChoices.map(dept => (
                      <option key={dept.id} value={dept.name}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Semester</label>
                    <select 
                      value={newSemester} onChange={(e: any) => setNewSemester(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none"
                    >
                      {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Section</label>
                    <select 
                      value={newSection} onChange={(e) => setNewSection(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none"
                    >
                      {['A','B','C','D'].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Email (Optional)</label>
                <input 
                  type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="e.g. active@university.edu"
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                />
              </div>

              {/* Special Accommodations */}
              <div className="bg-gray-50 dark:bg-slate-800/40 p-3 rounded-xl border border-gray-200/50 dark:border-slate-800 space-y-3">
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">Special Seating Rules</span>
                
                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    id="isDisabled" 
                    checked={newIsDisabled} 
                    onChange={(e) => setNewIsDisabled(e.target.checked)}
                    className="rounded border-gray-300 text-violet-600 focus:ring-violet-500 w-4 h-4"
                  />
                  <label htmlFor="isDisabled" className="text-xs text-gray-700 dark:text-gray-300 font-semibold cursor-pointer select-none">
                    Disabled Student (requires Front-Row priority desk)
                  </label>
                </div>

                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    id="isLeftHanded" 
                    checked={newIsLeftHanded} 
                    onChange={(e) => setNewIsLeftHanded(e.target.checked)}
                    className="rounded border-gray-300 text-violet-600 focus:ring-violet-500 w-4 h-4"
                  />
                  <label htmlFor="isLeftHanded" className="text-xs text-gray-700 dark:text-gray-300 font-semibold cursor-pointer select-none">
                    Left-Handed Candidate (prefers left/right corridor-side desks)
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  type="button" onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-semibold shadow-md shadow-violet-600/15 cursor-pointer"
                >
                  Register Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Overlay modal 2: Bulk Import */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full border border-gray-200 dark:border-slate-800 p-6 shadow-2xl relative animate-fade-in">
            <button 
              onClick={() => setShowImportModal(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Bulk CSV / Excel Import</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Upload institutional roll registers to synchronize database entries.</p>

            <div className="border-2 border-dashed border-gray-200 dark:border-slate-800 rounded-2xl p-8 text-center bg-gray-50/50 dark:bg-slate-900">
              <Download className="w-10 h-10 mx-auto text-violet-500 mb-3" />
              <p className="text-xs font-bold text-gray-700 dark:text-gray-200">Drag & Drop register sheets here</p>
              <span className="text-[10px] text-gray-400 block mt-1">supports .CSV, .XLSX up to 10MB</span>
              <button 
                onClick={() => {
                  alert('Bulk Import simulation completed! Added 15 new students.');
                  setShowImportModal(false);
                }}
                className="mt-4 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold rounded-lg shadow-sm cursor-pointer"
              >
                Browse Files
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlay modal 3: Student QR Card */}
      {activeQrCodeStudent && (
        <QRModal 
          student={activeQrCodeStudent} 
          onClose={() => setActiveQrCodeStudent(null)} 
        />
      )}

      {/* Overlay modal 3.5: Student Admit Card Modal */}
      {activeAdmitCardStudent && (
        <AdmitCardModal 
          student={activeAdmitCardStudent}
          currentUserRole="Admin"
          onClose={() => setActiveAdmitCardStudent(null)} 
        />
      )}

      {/* Overlay modal 4: QR Scanner & Gate Verification */}
      {showScannerModal && (
        <QRScannerModal 
          students={students} 
          onClose={() => setShowScannerModal(false)} 
        />
      )}

    </div>
  );
}
