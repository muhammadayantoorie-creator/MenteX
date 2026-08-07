import React, { useState } from 'react';
import { 
  Home, Landmark, Users, GraduationCap, Map, Calendar, 
  Settings, Award, Library, ChevronDown, ChevronRight, Menu, 
  X, LogOut, Bell, FileText, Share2, PanelLeftClose, PanelLeft, Shield, School, Activity, Radio, MessageSquare 
} from 'lucide-react';
import { AppTheme } from '../types';

import MentexLogo from './MentexLogo';

interface SidebarProps {
  currentTab: string;
  onTabChange: (tabName: string) => void;
  currentUserRole: 'Admin' | 'Student' | 'Teacher';
  onLogout: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({ 
  currentTab, 
  onTabChange, 
  currentUserRole, 
  onLogout,
  collapsed,
  onToggleCollapse
}: SidebarProps) {
  // Toggle state for the University Management sub-menu
  const [univMgmtOpen, setUnivMgmtOpen] = useState(true);

  const mainNavItems = [
    { name: 'Dashboard', icon: Home, roles: ['Admin'] },
    { name: 'CoE Command Center', icon: Radio, roles: ['Admin'] },
    { name: 'System Health', icon: Activity, roles: ['Admin'] },
    { name: 'Exam Management', icon: Shield, roles: ['Admin'] },
    { name: 'Seat Allocation', icon: Award, roles: ['Admin'] },
    { name: 'Teacher Duty Allocation', icon: ClipboardList, roles: ['Admin'] },
    { name: 'Reports', icon: FileText, roles: ['Admin'] },
    { name: 'Communication', icon: Share2, roles: ['Admin'] },
    { name: 'Feedback Center', icon: MessageSquare, roles: ['Admin', 'Student', 'Teacher'] },
    { name: 'Settings', icon: Settings, roles: ['Admin'] }
  ];

  const univMgmtItems = [
    { name: 'Faculty Structure', icon: Library },
    { name: 'Student Management', icon: Users },
    { name: 'Teacher Management', icon: GraduationCap },
    { name: 'Room Management', icon: Landmark },
    { name: 'Exam Scheduling', icon: Calendar }
  ];

  return (
    <aside 
      className={`fixed top-0 left-0 h-full bg-white dark:bg-slate-900 border-r border-gray-100 dark:border-slate-800/80 pt-16 z-30 flex flex-col justify-between transition-all duration-300 shadow-sm ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      
      {/* Top Main Navigation Lists */}
      <div className="flex-1 overflow-y-auto px-3 py-5 space-y-5 custom-scrollbar">
        
        {/* Toggle Collapse Button inside Sidebar */}
        <button 
          onClick={onToggleCollapse}
          className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50/50 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
        >
          {collapsed ? (
            <PanelLeft className="w-4.5 h-4.5 text-orange-600 mx-auto" />
          ) : (
            <>
              <PanelLeftClose className="w-4.5 h-4.5 text-orange-600" />
              <span className="text-gray-700 dark:text-gray-200 font-bold">Collapse Menu</span>
            </>
          )}
        </button>

        {/* University Logo and Brand Identity */}
        {!collapsed && (
          <div className="px-3.5 py-3 bg-[#FCFCFA] dark:bg-slate-800/60 rounded-2xl border border-orange-200/50 dark:border-slate-800 flex items-center gap-3 shadow-xs">
            <MentexLogo variant="icon" size="custom" customHeight={36} />
            <div className="text-left leading-tight">
              <span className="block font-extrabold text-slate-900 dark:text-white text-xs tracking-tight">National University of Technology</span>
              <span className="text-[10px] text-orange-600 dark:text-orange-400 font-extrabold uppercase">{currentUserRole} Portal</span>
            </div>
          </div>
        )}

        <nav className="space-y-1.5">
          {/* Admin Exclusive Views */}
          {currentUserRole === 'Admin' && (
            <>
              {/* Dashboard and standalone items */}
              <button
                onClick={() => onTabChange('Dashboard')}
                className={`w-full relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentTab === 'Dashboard'
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20 font-extrabold'
                    : 'text-gray-500 dark:text-gray-400 hover:bg-orange-50/60 dark:hover:bg-slate-800/50 hover:text-orange-950 dark:hover:text-gray-50'
                }`}
              >
                {currentTab === 'Dashboard' && (
                  <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-white rounded-r" />
                )}
                <Home className="w-4 h-4 shrink-0" />
                {!collapsed && <span>Dashboard</span>}
              </button>

              {/* Collapsible Section: University Management */}
              <div className="space-y-0.5">
                <button
                  onClick={() => !collapsed && setUnivMgmtOpen(!univMgmtOpen)}
                  disabled={collapsed}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Landmark className="w-4 h-4 shrink-0" />
                    {!collapsed && <span>University Mgmt</span>}
                  </div>
                  {!collapsed && (univMgmtOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />)}
                </button>

                {/* Sub items */}
                {(!collapsed && univMgmtOpen) && (
                  <div className="pl-3 space-y-1 border-l border-orange-200/60 dark:border-slate-800/80 ml-5">
                    {univMgmtItems.map((subItem) => {
                      const SubIcon = subItem.icon;
                      const isSubActive = currentTab === subItem.name;
                      return (
                        <button
                          key={subItem.name}
                          onClick={() => onTabChange(subItem.name)}
                          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                            isSubActive
                              ? 'bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 border-l-2 border-orange-600 font-black'
                              : 'text-gray-500 dark:text-gray-400 hover:bg-orange-50/40 dark:hover:bg-slate-800/30 hover:text-gray-900 dark:hover:text-gray-100'
                          }`}
                        >
                          <SubIcon className={`w-3.5 h-3.5 ${isSubActive ? 'text-orange-600 dark:text-orange-400' : 'text-gray-400'}`} />
                          <span>{subItem.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Standalone pages */}
              {mainNavItems.slice(1).map((item) => {
                const NavIcon = item.icon;
                const isItemActive = currentTab === item.name;
                return (
                  <button
                    key={item.name}
                    onClick={() => onTabChange(item.name)}
                    className={`w-full relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isItemActive
                        ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20 font-extrabold'
                        : 'text-gray-500 dark:text-gray-400 hover:bg-orange-50/60 dark:hover:bg-slate-800/50 hover:text-orange-950 dark:hover:text-gray-50'
                    }`}
                  >
                    {isItemActive && (
                      <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-white rounded-r" />
                    )}
                    <NavIcon className="w-4 h-4 shrink-0" />
                    {!collapsed && <span>{item.name}</span>}
                  </button>
                );
              })}
            </>
          )}

          {/* Student exclusive navigation */}
          {currentUserRole === 'Student' && (
            <div className="space-y-1.5">
              <button
                onClick={() => onTabChange('Student Portal')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  currentTab === 'Student Portal'
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                    : 'text-gray-500 dark:text-gray-400 hover:bg-orange-50/60 dark:hover:bg-slate-800/50 hover:text-orange-950 dark:hover:text-gray-50'
                }`}
              >
                <Users className="w-4 h-4 shrink-0" />
                {!collapsed && <span>Student Hub</span>}
              </button>

              <button
                onClick={() => onTabChange('Feedback Center')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  currentTab === 'Feedback Center'
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                    : 'text-gray-500 dark:text-gray-400 hover:bg-orange-50/60 dark:hover:bg-slate-800/50 hover:text-orange-950 dark:hover:text-gray-50'
                }`}
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                {!collapsed && <span>Feedback & Improvement</span>}
              </button>
            </div>
          )}

          {/* Teacher exclusive navigation */}
          {currentUserRole === 'Teacher' && (
            <div className="space-y-1.5">
              <button
                onClick={() => onTabChange('Teacher Portal')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  currentTab === 'Teacher Portal'
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                    : 'text-gray-500 dark:text-gray-400 hover:bg-orange-50/60 dark:hover:bg-slate-800/50 hover:text-orange-950 dark:hover:text-gray-50'
                }`}
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                {!collapsed && <span>Teacher Hub</span>}
              </button>

              <button
                onClick={() => onTabChange('Feedback Center')}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  currentTab === 'Feedback Center'
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                    : 'text-gray-500 dark:text-gray-400 hover:bg-orange-50/60 dark:hover:bg-slate-800/50 hover:text-orange-950 dark:hover:text-gray-50'
                }`}
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                {!collapsed && <span>Feedback & Improvement</span>}
              </button>
            </div>
          )}

        </nav>
      </div>

      {/* MenteX Brand Footer */}
      <div className="p-3 border-t border-gray-100 dark:border-slate-800 space-y-2">
        {!collapsed ? (
          <div className="px-2 py-1.5 rounded-xl bg-slate-900 text-white flex items-center justify-between border border-emerald-500/20">
            <MentexLogo variant="header" dark />
            <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-500/30">
              v2.5
            </span>
          </div>
        ) : (
          <div className="flex justify-center py-1">
            <MentexLogo variant="appIcon" size="custom" customHeight={28} />
          </div>
        )}

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>

    </aside>
  );
}

// Auxiliary icon proxy
function ClipboardList(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M12 11h4" />
      <path d="M12 16h4" />
      <path d="M8 11h.01" />
      <path d="M8 16h.01" />
    </svg>
  );
}

