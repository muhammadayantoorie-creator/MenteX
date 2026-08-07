import React, { useState, useMemo } from 'react';
import { Search, Mail, Phone, Calendar, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { Teacher } from '../types';
import TiltCard from './TiltCard';

interface TeacherListProps {
  teachers: Teacher[];
  onAddTeacher: (teacher: Teacher) => void;
}

export default function TeacherList({ teachers, onAddTeacher }: TeacherListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState<'All' | 'Available' | 'On Leave' | 'Busy'>('All');

  const filteredTeachers = useMemo(() => {
    return teachers.filter(t => {
      const matchQuery = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         t.department.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchAvail = availabilityFilter === 'All' || t.availability === availabilityFilter;
      
      return matchQuery && matchAvail;
    });
  }, [teachers, searchQuery, availabilityFilter]);

  return (
    <div className="space-y-6 animate-fade-in">
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Faculty & Teachers</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">View teaching staff directories, invigilation capacities, and active schedules.</p>
      </div>

      {/* Filter and search bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text"
            placeholder="Search teachers by name or department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-violet-500/10 focus:border-violet-500 outline-none text-gray-900 dark:text-white transition-all"
          />
        </div>
        <div>
          <select
            value={availabilityFilter}
            onChange={(e: any) => setAvailabilityFilter(e.target.value)}
            className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-3 py-2 rounded-xl text-xs text-gray-700 dark:text-gray-300 focus:outline-none"
          >
            <option value="All">All Availability States</option>
            <option value="Available">Available</option>
            <option value="Busy">Busy</option>
            <option value="On Leave">On Leave</option>
          </select>
        </div>
      </div>

      {/* Grid of Teachers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTeachers.map((teacher) => {
          const dutyRatio = teacher.assignedDuties / teacher.maxDuties;
          const isOverloaded = teacher.assignedDuties >= teacher.maxDuties;

          return (
            <TiltCard 
              key={teacher.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/50 dark:border-slate-800/80 shadow-sm p-6 hover:shadow-md transition-all relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Upper row */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">{teacher.name}</h3>
                    <span className="text-xs text-gray-400 dark:text-gray-500 font-semibold">{teacher.department}</span>
                  </div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    teacher.availability === 'Available'
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
                      : teacher.availability === 'Busy'
                      ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400'
                      : 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400'
                  }`}>
                    {teacher.availability}
                  </span>
                </div>

                {/* Contacts */}
                <div className="space-y-2 text-xs text-gray-500 dark:text-gray-400 mb-6">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-gray-400" />
                    <span>{teacher.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-gray-400" />
                    <span>{teacher.phone}</span>
                  </div>
                </div>
              </div>

              {/* Duty allocation status */}
              <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80">
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider text-[10px]">
                    Invigilation Load
                  </span>
                  <span className="font-mono font-bold text-gray-700 dark:text-gray-300">
                    {teacher.assignedDuties} / {teacher.maxDuties} duties
                  </span>
                </div>
                
                <div className="w-full bg-gray-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      isOverloaded 
                        ? 'bg-rose-500' 
                        : dutyRatio >= 0.7 
                        ? 'bg-amber-500' 
                        : 'bg-violet-600'
                    }`}
                    style={{ width: `${Math.min(dutyRatio * 100, 100)}%` }}
                  />
                </div>

                {isOverloaded && (
                  <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-rose-500">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Duty threshold reached</span>
                  </div>
                )}
              </div>
            </TiltCard>
          );
        })}
      </div>

    </div>
  );
}
