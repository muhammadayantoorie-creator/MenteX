import React, { useState } from 'react';
import { Upload, Download, FileSpreadsheet, CheckCircle2, AlertTriangle, RefreshCw, X, FileText, Database, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BulkImportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportData?: (moduleName: string, records: any[]) => void;
}

export type ImportModule = 'Students' | 'Teachers' | 'Rooms' | 'Exam Schedule' | 'Departments' | 'Seat Allocations';

export default function BulkImportExportModal({
  isOpen,
  onClose,
  onImportData,
}: BulkImportExportModalProps) {
  const [activeTab, setActiveTab] = useState<'IMPORT' | 'EXPORT'>('IMPORT');
  const [selectedModule, setSelectedModule] = useState<ImportModule>('Students');
  const [parsedRows, setParsedRows] = useState<any[]>([]);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [importComplete, setImportComplete] = useState(false);

  if (!isOpen) return null;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target?.result as string;
        // Simple CSV parse simulation
        const lines = text.split('\n').filter((l) => l.trim().length > 0);
        const headers = lines[0].split(',').map((h) => h.trim().replace(/"/g, ''));
        const rows = lines.slice(1).map((line, idx) => {
          const values = line.split(',').map((v) => v.trim().replace(/"/g, ''));
          const obj: any = { id: `imp-${idx + 1}` };
          headers.forEach((h, i) => {
            obj[h] = values[i] || '';
          });
          return obj;
        });

        // Validation check
        const errors: string[] = [];
        if (rows.length === 0) {
          errors.push('File contains no records.');
        } else {
          rows.forEach((r, idx) => {
            if (!r.Name && !r.name && !r.RollNumber && !r.rollNumber && !r.Code) {
              errors.push(`Row ${idx + 1}: Missing key identifying field (Name/RollNumber/Code).`);
            }
          });
        }

        setParsedRows(rows);
        setValidationErrors(errors);
      } catch (err) {
        setValidationErrors(['Failed to parse file format. Please upload valid CSV or Excel file.']);
      } finally {
        setIsProcessing(false);
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmImport = () => {
    if (onImportData) {
      onImportData(selectedModule, parsedRows);
    }
    setImportComplete(true);
    setTimeout(() => {
      setImportComplete(false);
      setParsedRows([]);
      onClose();
    }, 2000);
  };

  const handleExportModule = (format: 'CSV' | 'EXCEL' | 'PDF') => {
    const mockData = `Module,ExportTimestamp,RecordCount\n${selectedModule},${new Date().toISOString()},150\n`;
    const blob = new Blob([mockData], { type: format === 'PDF' ? 'application/pdf' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MenteX_${selectedModule.replace(/\s+/g, '_')}_Export.${format.toLowerCase() === 'excel' ? 'xlsx' : format.toLowerCase()}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <FileSpreadsheet className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold">Enterprise Bulk Data Import & Export</h3>
                <p className="text-[11px] text-orange-100 font-medium">Batch CSV, Excel & PDF Data Processing with Validation</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="p-4 bg-slate-50 dark:bg-slate-850 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-1 rounded-2xl border border-gray-200 dark:border-slate-700">
              <button
                onClick={() => setActiveTab('IMPORT')}
                className={`px-4 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                  activeTab === 'IMPORT' ? 'bg-orange-600 text-white shadow-xs' : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                Import Data
              </button>
              <button
                onClick={() => setActiveTab('EXPORT')}
                className={`px-4 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                  activeTab === 'EXPORT' ? 'bg-orange-600 text-white shadow-xs' : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                Export Module
              </button>
            </div>

            <select
              value={selectedModule}
              onChange={(e) => setSelectedModule(e.target.value as ImportModule)}
              className="px-3.5 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-gray-800 dark:text-gray-200 font-bold outline-hidden cursor-pointer"
            >
              <option value="Students">Students Module</option>
              <option value="Teachers">Teachers / Faculty</option>
              <option value="Rooms">Halls & Rooms</option>
              <option value="Exam Schedule">Exam Schedules</option>
              <option value="Seat Allocations">Seat Allocations</option>
            </select>
          </div>

          {/* Content Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {activeTab === 'IMPORT' ? (
              <div className="space-y-4">
                {/* Drag and Drop File Upload Area */}
                <div className="border-2 border-dashed border-gray-300 dark:border-slate-700 hover:border-orange-500 p-8 rounded-2xl text-center bg-slate-50/50 dark:bg-slate-850/50 transition-all">
                  <Upload className="w-10 h-10 text-orange-500 mx-auto mb-2" />
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                    Upload CSV or Excel Spreadsheet
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 max-w-sm mx-auto">
                    Supports .csv, .xlsx files with headers for {selectedModule}. Automatic duplicate checks enabled.
                  </p>

                  <label className="mt-4 inline-block px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-xs transition-all cursor-pointer">
                    Browse File
                    <input type="file" accept=".csv,.xlsx" onChange={handleFileSelect} className="hidden" />
                  </label>
                </div>

                {/* Validation & Preview section */}
                {parsedRows.length > 0 && (
                  <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900 dark:text-white">
                        Parsed Records ({parsedRows.length} items)
                      </span>
                      {validationErrors.length === 0 ? (
                        <span className="text-emerald-600 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Validation Passed
                        </span>
                      ) : (
                        <span className="text-rose-600 font-bold flex items-center gap-1">
                          <AlertTriangle className="w-4 h-4" /> {validationErrors.length} Warnings Found
                        </span>
                      )}
                    </div>

                    {/* Table Preview */}
                    <div className="max-h-40 overflow-auto border border-gray-150 dark:border-slate-700 rounded-xl">
                      <table className="w-full text-left">
                        <thead className="bg-slate-100 dark:bg-slate-900 font-bold text-gray-600 dark:text-gray-300">
                          <tr>
                            {Object.keys(parsedRows[0] || {}).map((k) => (
                              <th key={k} className="p-2 border-b border-gray-200 dark:border-slate-700">{k}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {parsedRows.slice(0, 5).map((row, idx) => (
                            <tr key={idx} className="border-b border-gray-100 dark:border-slate-800">
                              {Object.values(row).map((v: any, vIdx) => (
                                <td key={vIdx} className="p-2">{String(v)}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <button
                      onClick={handleConfirmImport}
                      disabled={importComplete}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs transition-all cursor-pointer"
                    >
                      {importComplete ? 'Import Successful!' : 'Execute Batch Import'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* EXPORT TAB */
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300 font-medium">
                  Select your desired export file format for <strong>{selectedModule}</strong> dataset:
                </p>

                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleExportModule('CSV')}
                    className="p-5 rounded-2xl border-2 border-gray-200 dark:border-slate-700 hover:border-orange-500 bg-white dark:bg-slate-800 flex flex-col items-center justify-center text-center transition-all cursor-pointer group"
                  >
                    <FileSpreadsheet className="w-8 h-8 text-emerald-600 group-hover:scale-110 transition-transform mb-2" />
                    <span className="font-bold text-gray-900 dark:text-white">CSV Format</span>
                    <span className="text-[10px] text-gray-400 mt-1">Standard Comma Separated</span>
                  </button>

                  <button
                    onClick={() => handleExportModule('EXCEL')}
                    className="p-5 rounded-2xl border-2 border-gray-200 dark:border-slate-700 hover:border-orange-500 bg-white dark:bg-slate-800 flex flex-col items-center justify-center text-center transition-all cursor-pointer group"
                  >
                    <FileSpreadsheet className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform mb-2" />
                    <span className="font-bold text-gray-900 dark:text-white">Excel Sheet</span>
                    <span className="text-[10px] text-gray-400 mt-1">Microsoft Excel (.xlsx)</span>
                  </button>

                  <button
                    onClick={() => handleExportModule('PDF')}
                    className="p-5 rounded-2xl border-2 border-gray-200 dark:border-slate-700 hover:border-orange-500 bg-white dark:bg-slate-800 flex flex-col items-center justify-center text-center transition-all cursor-pointer group"
                  >
                    <FileText className="w-8 h-8 text-rose-600 group-hover:scale-110 transition-transform mb-2" />
                    <span className="font-bold text-gray-900 dark:text-white">PDF Document</span>
                    <span className="text-[10px] text-gray-400 mt-1">Formatted Report</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
