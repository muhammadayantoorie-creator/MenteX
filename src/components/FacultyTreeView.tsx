import React, { useState } from 'react';
import { ChevronDown, ChevronRight, School, GraduationCap, Users, BookOpen, Layers } from 'lucide-react';
import { Department } from '../types';

interface FacultyTreeViewProps {
  departments: Department[];
}

export default function FacultyTreeView({ departments }: FacultyTreeViewProps) {
  // Tree expansion states
  const [expandedFaculties, setExpandedFaculties] = useState<Record<string, boolean>>({
    'Engineering': true,
    'Information Technology': true
  });

  const toggleFaculty = (fac: string) => {
    setExpandedFaculties(prev => ({
      ...prev,
      [fac]: !prev[fac]
    }));
  };

  const engineeringDepts = departments.filter(d => d.faculty === 'Engineering');
  const itDepts = departments.filter(d => d.faculty === 'Information Technology');

  // Let's render a gorgeous, Microsoft 365 Admin style expandable hierarchy tree view
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Faculty Hierarchy</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">View and traverse academic organizational faculties & departments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Expandable Tree View */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Institutional Tree</h2>

          <div className="space-y-4">
            
            {/* Faculty 1: Engineering */}
            <div className="border border-gray-100 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
              <button 
                onClick={() => toggleFaculty('Engineering')}
                className="w-full flex items-center justify-between p-4 bg-gray-50/50 dark:bg-slate-800/40 hover:bg-gray-100/50 dark:hover:bg-slate-800/80 transition-all cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 rounded-lg">
                    <School className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">Faculty of Engineering</h3>
                    <span className="text-[11px] font-bold text-gray-400 uppercase">{engineeringDepts.length} Departments</span>
                  </div>
                </div>
                {expandedFaculties['Engineering'] ? (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {expandedFaculties['Engineering'] && (
                <div className="p-4 bg-white dark:bg-slate-900/60 divide-y divide-gray-50 dark:divide-slate-800/50">
                  {engineeringDepts.map(dept => (
                    <div key={dept.id} className="py-3 pl-8 flex items-center justify-between hover:bg-gray-50/40 dark:hover:bg-slate-800/20 rounded-lg pr-4 transition-colors">
                      <div className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          {dept.name}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/30 px-2 py-0.5 rounded">
                        {dept.code}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Faculty 2: Information Technology */}
            <div className="border border-gray-100 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
              <button 
                onClick={() => toggleFaculty('Information Technology')}
                className="w-full flex items-center justify-between p-4 bg-gray-50/50 dark:bg-slate-800/40 hover:bg-gray-100/50 dark:hover:bg-slate-800/80 transition-all cursor-pointer text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 rounded-lg">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">Faculty of Information Technology</h3>
                    <span className="text-[11px] font-bold text-gray-400 uppercase">{itDepts.length} Departments</span>
                  </div>
                </div>
                {expandedFaculties['Information Technology'] ? (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {expandedFaculties['Information Technology'] && (
                <div className="p-4 bg-white dark:bg-slate-900/60 divide-y divide-gray-50 dark:divide-slate-800/50">
                  {itDepts.map(dept => (
                    <div key={dept.id} className="py-3 pl-8 flex items-center justify-between hover:bg-gray-50/40 dark:hover:bg-slate-800/20 rounded-lg pr-4 transition-colors">
                      <div className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          {dept.name}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/30 px-2 py-0.5 rounded">
                        {dept.code}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Informative Stats panel on the right */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm p-6">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider text-gray-400 mb-4">Structure Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-800/40 rounded-xl">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-violet-500" />
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Total Departments</span>
                </div>
                <span className="text-sm font-extrabold text-gray-900 dark:text-white">{departments.length}</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-800/40 rounded-xl">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-sky-500" />
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Blended Sections</span>
                </div>
                <span className="text-sm font-extrabold text-gray-900 dark:text-white">A, B, C, D</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-800/40 rounded-xl">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Max Semesters</span>
                </div>
                <span className="text-sm font-extrabold text-gray-900 dark:text-white">8 Semesters</span>
              </div>
            </div>
          </div>

          <div className="p-5 bg-gradient-to-tr from-violet-600 to-fuchsia-600 text-white rounded-2xl shadow-md">
            <h3 className="text-sm font-bold mb-2">Automated Rules Status</h3>
            <p className="text-xs text-violet-100 leading-relaxed mb-4">
              Our system is configured to blend cohorts during Seat Allocation from adjacent rows in the hierarchy tree to guarantee exam integrity.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-white bg-violet-700/50 p-2 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Seat blending rules: Active</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
