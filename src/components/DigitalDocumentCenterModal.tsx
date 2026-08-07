import React, { useState } from 'react';
import { 
  FileText, Download, Eye, Printer, Share2, Archive, Search, Filter, CheckCircle2, X, Folder 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DigitalDocumentCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface UniversityDocument {
  id: string;
  category: 'Admit Card' | 'Seat Slip' | 'Timetable' | 'Attendance Sheet' | 'Teacher Duty Slip' | 'Smart Report' | 'Certificate';
  title: string;
  department: string;
  dateCreated: string;
  fileSize: string;
  isArchived: boolean;
}

export default function DigitalDocumentCenterModal({ isOpen, onClose }: DigitalDocumentCenterModalProps) {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState<string>('ALL');
  const [activePreviewDoc, setActivePreviewDoc] = useState<UniversityDocument | null>(null);

  const [docs, setDocs] = useState<UniversityDocument[]>([
    {
      id: 'doc-1',
      category: 'Admit Card',
      title: 'Official Spring 2026 Admit Pass — CS Batch 2024',
      department: 'Computer Science',
      dateCreated: '2026-07-20',
      fileSize: '1.2 MB',
      isArchived: false,
    },
    {
      id: 'doc-2',
      category: 'Seat Slip',
      title: 'Hall 101 Desk Seat Cards — Final Allocation Grid',
      department: 'Electrical Engineering',
      dateCreated: '2026-07-21',
      fileSize: '840 KB',
      isArchived: false,
    },
    {
      id: 'doc-3',
      category: 'Timetable',
      title: 'Master Mid-Term Timetable Schedule — All Faculties',
      department: 'University Registrar',
      dateCreated: '2026-07-18',
      fileSize: '2.4 MB',
      isArchived: false,
    },
    {
      id: 'doc-4',
      category: 'Attendance Sheet',
      title: 'Official Candidate Attendance Roster — Hall 101',
      department: 'Computer Science',
      dateCreated: '2026-07-22',
      fileSize: '620 KB',
      isArchived: false,
    },
    {
      id: 'doc-5',
      category: 'Teacher Duty Slip',
      title: 'Invigilator Duty Authorization Pass — Prof. Sarah',
      department: 'Management Sciences',
      dateCreated: '2026-07-19',
      fileSize: '450 KB',
      isArchived: false,
    },
  ]);

  if (!isOpen) return null;

  const handleDownload = (doc: UniversityDocument) => {
    const text = `NATIONAL UNIVERSITY OF TECHNOLOGY\nOFFICIAL DOCUMENT: ${doc.title}\nCategory: ${doc.category}\nDept: ${doc.department}\nGenerated: ${doc.dateCreated}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${doc.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const filteredDocs = docs.filter((d) => {
    const matchesCat = filterCat === 'ALL' || d.category === filterCat;
    const matchesSearch =
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.department.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-5xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[88vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <Folder className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-extrabold tracking-tight">University Digital Document Repository & Vault</h3>
                <p className="text-[11px] text-orange-100 font-medium">
                  Admit Passes, Seat Slips, Duty Authorization Slips, Attendance Rosters & Reports
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search & Filter Bar */}
          <div className="p-4 bg-slate-50 dark:bg-slate-850 border-b border-gray-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search document vault..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-800 dark:text-gray-200 text-xs outline-hidden"
              />
            </div>

            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              className="p-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-800 dark:text-gray-200 text-xs outline-hidden cursor-pointer"
            >
              <option value="ALL">All Document Types</option>
              <option value="Admit Card">Admit Cards</option>
              <option value="Seat Slip">Seat Slips</option>
              <option value="Timetable">Timetables</option>
              <option value="Attendance Sheet">Attendance Sheets</option>
              <option value="Teacher Duty Slip">Teacher Duty Slips</option>
            </select>
          </div>

          {/* Content Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200/80 dark:border-slate-700 hover:border-orange-500 transition-all shadow-xs flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="px-2 py-0.5 bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 rounded font-bold text-[10px] uppercase">
                        {doc.category}
                      </span>
                      <span className="font-mono text-[10px] text-gray-400">{doc.fileSize}</span>
                    </div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-xs">{doc.title}</h4>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400">{doc.department} • Created {doc.dateCreated}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-slate-700">
                    <button
                      onClick={() => setActivePreviewDoc(doc)}
                      className="px-3 py-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-gray-800 dark:text-gray-200 font-bold rounded-xl flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" /> Preview
                    </button>

                    <button
                      onClick={() => handleDownload(doc)}
                      className="px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
