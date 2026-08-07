import React, { useState } from 'react';
import { 
  Navigation, MapPin, Compass, Clock, Building, Layers, ArrowUpRight, 
  Accessibility, Shield, ParkingCircle, Library as LibraryIcon, X, Search 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CampusNavigationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CampusNavigationModal({ isOpen, onClose }: CampusNavigationModalProps) {
  const [targetRoom, setTargetRoom] = useState('Hall 101 (Main Exam Center)');
  const [startPoint, setStartPoint] = useState('Main Campus Gate 1');
  const [accessibleOnly, setAccessibleOnly] = useState(false);

  const roomLocations: Record<string, {
    building: string;
    floor: string;
    block: string;
    staircase: string;
    elevator: string;
    estWalkTime: string;
    distance: string;
    steps: string[];
    emergencyExit: string;
  }> = {
    'Hall 101 (Main Exam Center)': {
      building: 'Central Academic Block A',
      floor: '1st Floor (West Wing)',
      block: 'Block-A / Hall 101',
      staircase: 'Stairwell W-2',
      elevator: 'Elevator A-1 (Ramp Access Available)',
      estWalkTime: '3.5 mins',
      distance: '240 meters',
      steps: [
        'Enter through Campus Main Gate 1.',
        'Proceed straight past the Central Fountain towards Academic Block A.',
        'Take Elevator A-1 or Stairwell W-2 to Floor 1.',
        'Turn left at the Dean’s corridor; Hall 101 is at the end of West Wing.'
      ],
      emergencyExit: 'West Exit Gate 3 (30m distance)',
    },
    'Lab 204 (CS Dept)': {
      building: 'Computing & Science Complex',
      floor: '2nd Floor (East Block)',
      block: 'CS Tower',
      staircase: 'Stairwell CS-East',
      elevator: 'Elevator CS-2',
      estWalkTime: '5.0 mins',
      distance: '380 meters',
      steps: [
        'Enter through Campus Main Gate 1 or Gate 2.',
        'Head towards CS Tower opposite Student Library.',
        'Take CS-2 Elevator directly to Floor 2.',
        'Lab 204 is adjacent to the AI Innovation Center.'
      ],
      emergencyExit: 'CS Emergency Stairwell E-1',
    },
    'Auditorium B (Management Science)': {
      building: 'Management Science Pavilion',
      floor: 'Ground Floor',
      block: 'Pavilion B',
      staircase: 'Ground Level (No Stairs Required)',
      elevator: 'Ground Level Ramp',
      estWalkTime: '2.0 mins',
      distance: '150 meters',
      steps: [
        'Enter via Gate 1.',
        'Take immediate right along the shaded walkway.',
        'Management Science Auditorium B entrance is clearly signposted with digital banners.'
      ],
      emergencyExit: 'Pavilion Main Glass Double Doors',
    },
  };

  const selectedLoc = roomLocations[targetRoom] || roomLocations['Hall 101 (Main Exam Center)'];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[88vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 p-6 text-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-extrabold tracking-tight">Smart Campus Pathfinder & Exam Hall Navigator</h3>
                <p className="text-[11px] text-orange-100 font-medium">
                  Shortest Paths, Floor Maps, Staircases, Elevators & Wheelchair Routes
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

          {/* Location Selector Bar */}
          <div className="p-4 bg-slate-50 dark:bg-slate-850 border-b border-gray-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-3 shrink-0">
            <div>
              <label className="block font-bold text-gray-700 dark:text-gray-300 text-[10px] mb-1">Starting Location</label>
              <select
                value={startPoint}
                onChange={(e) => setStartPoint(e.target.value)}
                className="w-full p-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-800 dark:text-gray-200 outline-hidden cursor-pointer"
              >
                <option>Main Campus Gate 1</option>
                <option>North Parking Lot B</option>
                <option>Central Student Library</option>
                <option>Faculty Staff Block</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-700 dark:text-gray-300 text-[10px] mb-1">Target Exam Room / Hall</label>
              <select
                value={targetRoom}
                onChange={(e) => setTargetRoom(e.target.value)}
                className="w-full p-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl font-bold text-gray-800 dark:text-gray-200 outline-hidden cursor-pointer"
              >
                {Object.keys(roomLocations).map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between pt-4">
              <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700 dark:text-gray-300 text-[11px]">
                <input
                  type="checkbox"
                  checked={accessibleOnly}
                  onChange={(e) => setAccessibleOnly(e.target.checked)}
                  className="rounded text-orange-600 focus:ring-orange-500 w-4 h-4 cursor-pointer"
                />
                <Accessibility className="w-4 h-4 text-orange-500" />
                <span>Wheelchair Accessible Route</span>
              </label>
            </div>
          </div>

          {/* Content Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {/* Quick Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 bg-orange-50/60 dark:bg-slate-800 rounded-2xl border border-orange-200/60 dark:border-slate-700 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase flex items-center gap-1">
                  <Clock className="w-3 h-3 text-orange-600" /> Walking Time
                </span>
                <p className="text-lg font-black text-gray-900 dark:text-white">{selectedLoc.estWalkTime}</p>
                <span className="text-[10px] text-gray-500 font-mono">{selectedLoc.distance}</span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase flex items-center gap-1">
                  <Building className="w-3 h-3 text-blue-600" /> Building & Floor
                </span>
                <p className="text-xs font-black text-gray-900 dark:text-white truncate">{selectedLoc.building}</p>
                <span className="text-[10px] text-blue-600 font-bold">{selectedLoc.floor}</span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase flex items-center gap-1">
                  <Layers className="w-3 h-3 text-emerald-600" /> Access Vertical
                </span>
                <p className="text-xs font-black text-gray-900 dark:text-white truncate">{selectedLoc.elevator}</p>
                <span className="text-[10px] text-gray-500">{selectedLoc.staircase}</span>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase flex items-center gap-1">
                  <Shield className="w-3 h-3 text-rose-600" /> Emergency Exit
                </span>
                <p className="text-xs font-black text-rose-600 dark:text-rose-400 truncate">{selectedLoc.emergencyExit}</p>
                <span className="text-[10px] text-gray-500">Signposted in Red</span>
              </div>
            </div>

            {/* Turn-by-Turn Route Instructions */}
            <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-gray-200 dark:border-slate-700 space-y-4">
              <h4 className="font-extrabold text-gray-900 dark:text-white text-sm flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-orange-600" />
                  Turn-by-Turn Pathfinder Directions
                </span>
                <span className="text-[10px] bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full font-bold">
                  {accessibleOnly ? 'Ramp & Elevator Route' : 'Fastest Pedestrian Route'}
                </span>
              </h4>

              <div className="space-y-3">
                {selectedLoc.steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-gray-100 dark:border-slate-800">
                    <div className="w-6 h-6 rounded-xl bg-orange-600 text-white font-extrabold flex items-center justify-center shrink-0 text-xs">
                      {idx + 1}
                    </div>
                    <p className="text-gray-800 dark:text-gray-200 font-medium text-xs pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Campus Landmark Quick Map Legend */}
            <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-gray-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px]">
              <div className="flex items-center gap-2">
                <ParkingCircle className="w-4 h-4 text-blue-500" />
                <span className="font-bold text-gray-700 dark:text-gray-300">Exam Candidate Parking: Lot B (Gate 1)</span>
              </div>

              <div className="flex items-center gap-2">
                <LibraryIcon className="w-4 h-4 text-amber-500" />
                <span className="font-bold text-gray-700 dark:text-gray-300">Library Quiet Study Zone (Building C)</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
