import React, { useState, useMemo } from 'react';
import { 
  Landmark, Compass, HelpCircle, AlertTriangle, Layers, Plus, 
  CheckCircle2, Flame, Map, Sliders, ShieldAlert, Sparkles, Building2, LayoutGrid, Info 
} from 'lucide-react';
import { Room } from '../types';
import TiltCard from './TiltCard';

interface RoomGridProps {
  rooms: Room[];
  onAddRoom: (room: Room) => void;
}

export default function RoomGrid({ rooms, onAddRoom }: RoomGridProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [isHeatmapActive, setIsHeatmapActive] = useState(true); // Default to active for premium visual showcase!
  
  // New Room Inputs
  const [newRoomNo, setNewRoomNo] = useState('');
  const [newBuilding, setNewBuilding] = useState('Block C (IT Block)');
  const [newFloor, setNewFloor] = useState(2);
  const [newCapacity, setNewCapacity] = useState(60);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRoom: Room = {
      id: `rm-${Date.now()}`,
      roomNumber: newRoomNo,
      building: newBuilding,
      floor: Number(newFloor),
      capacity: Number(newCapacity),
      occupiedSeats: 0,
      status: 'Available'
    };
    onAddRoom(newRoom);
    setShowAddModal(false);
    setNewRoomNo('');
  };

  // Peak metrics for heatmap summary
  const heatmapMetrics = useMemo(() => {
    let totalCapacity = 0;
    let totalOccupied = 0;
    let peakRoom: Room | null = null;
    let peakRate = 0;

    rooms.forEach(r => {
      totalCapacity += r.capacity;
      totalOccupied += r.occupiedSeats;
      const rate = (r.occupiedSeats / r.capacity) * 100;
      if (rate > peakRate) {
        peakRate = rate;
        peakRoom = r;
      }
    });

    const averageLoad = Math.round((totalOccupied / Math.max(1, totalCapacity)) * 100);

    return {
      totalCapacity,
      totalOccupied,
      averageLoad,
      peakRoom,
      peakRate: Math.round(peakRate)
    };
  }, [rooms]);

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header controls with Heatmap switcher */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Exams Venues</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Track exam hall layouts, floor plans, physical spacing setups, and live seating ratios.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Heatmap Toggle */}
          <button
            onClick={() => setIsHeatmapActive(!isHeatmapActive)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
              isHeatmapActive 
                ? 'bg-orange-500 text-white border-orange-500 shadow-orange-500/10 hover:bg-orange-600' 
                : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-slate-800 hover:bg-gray-50'
            }`}
          >
            <Flame className={`w-4 h-4 ${isHeatmapActive ? 'animate-bounce' : ''}`} />
            Occupancy Heatmap: {isHeatmapActive ? 'ACTIVE' : 'OFF'}
          </button>

          <button 
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-all flex items-center gap-1.5 shadow-md shadow-violet-600/15 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Venue
          </button>
        </div>
      </div>

      {/* Heatmap Overview Dashboard Bento Box */}
      {isHeatmapActive && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-5 bg-gradient-to-br from-orange-50/50 via-white to-violet-50/10 dark:from-slate-900/60 dark:via-slate-900 dark:to-slate-950 border border-orange-100/50 dark:border-orange-950/30 rounded-2xl shadow-xs">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-orange-100 dark:bg-orange-950/40 text-orange-600 rounded-xl shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Campus Load Average</span>
              <div className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1">{heatmapMetrics.averageLoad}% Capacity</div>
              <p className="text-[11px] text-gray-500 mt-1">Calculated across {rooms.length} venues in active exam session.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t md:border-t-0 md:border-l border-gray-100 dark:border-slate-800/85 pt-4 md:pt-0 md:pl-5">
            <div className="p-2.5 bg-rose-100 dark:bg-rose-950/40 text-rose-600 rounded-xl shrink-0">
              <ShieldAlert className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Peak Crowded Venue</span>
              <div className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1">
                {heatmapMetrics.peakRoom ? `Room ${(heatmapMetrics.peakRoom as any).roomNumber}` : 'None'}
              </div>
              <p className="text-[11px] text-gray-500 mt-1">Operating at {heatmapMetrics.peakRate}% capacity load.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t md:border-t-0 md:border-l border-gray-100 dark:border-slate-800/85 pt-4 md:pt-0 md:pl-5">
            <div className="p-2.5 bg-violet-100 dark:bg-violet-950/40 text-violet-600 rounded-xl shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Total Allocated Desks</span>
              <div className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1">
                {heatmapMetrics.totalOccupied} / {heatmapMetrics.totalCapacity}
              </div>
              <p className="text-[11px] text-gray-500 mt-1">Candidates spaced with anti-malpractice borders.</p>
            </div>
          </div>
        </div>
      )}

      {/* Heatmap Legend indicator */}
      {isHeatmapActive && (
        <div className="p-3 bg-white dark:bg-slate-900 border border-gray-150 dark:border-slate-800 rounded-xl flex flex-wrap items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-orange-500 shrink-0" />
            <span className="font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Heatmap Load Legend:</span>
          </div>
          <div className="flex flex-wrap gap-4 font-semibold">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-rose-500 border border-rose-300" /> High Crowding (≥ 80%)</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-amber-500 border border-amber-300" /> Moderate Crowding (40% - 79%)</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-500 border border-emerald-300" /> Low Crowding (1% - 39%)</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-blue-500 border border-blue-300" /> Vacant (0%)</span>
          </div>
        </div>
      )}

      {/* Floorplan visual load indicator block */}
      {isHeatmapActive && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-150 dark:border-slate-800 p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <LayoutGrid className="w-4 h-4 text-orange-500" />
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Section Load Matrix</span>
          </div>

          {/* Grid representing physical floor layers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
            <div className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-xl border border-gray-100 dark:border-slate-850">
              <span className="block text-gray-400 text-[10px] uppercase font-bold tracking-widest mb-1.5">FLOOR 4 (IT BLOCK)</span>
              <div className="flex items-center justify-between">
                <span>Room 402, Hall A, Lab 2</span>
                <span className="text-rose-500 font-extrabold uppercase">Peak Operating</span>
              </div>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-xl border border-gray-100 dark:border-slate-850">
              <span className="block text-gray-400 text-[10px] uppercase font-bold tracking-widest mb-1.5">FLOOR 3 (MAIN BLOCK)</span>
              <div className="flex items-center justify-between">
                <span>Room 305</span>
                <span className="text-amber-500 font-extrabold uppercase">Moderate</span>
              </div>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-slate-800/40 rounded-xl border border-gray-100 dark:border-slate-850">
              <span className="block text-gray-400 text-[10px] uppercase font-bold tracking-widest mb-1.5">FLOOR 1 (ADMIN BLOCK)</span>
              <div className="flex items-center justify-between">
                <span>Room 101</span>
                <span className="text-emerald-500 font-extrabold uppercase">Safe Load</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid of Rooms */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => {
          const occupancyRate = (room.occupiedSeats / room.capacity) * 100;
          const remainingSeats = room.capacity - room.occupiedSeats;

          // Compute heatmap color cards
          const isHigh = occupancyRate >= 80;
          const isMedium = occupancyRate >= 40 && occupancyRate < 80;
          const isLow = occupancyRate > 0 && occupancyRate < 40;
          const isEmpty = occupancyRate === 0;

          let heatmapBorderClass = 'border-gray-200/50 dark:border-slate-800/80';
          let heatmapBgClass = 'bg-white dark:bg-slate-900';
          
          if (isHeatmapActive) {
            if (isHigh) {
              heatmapBorderClass = 'border-rose-400 dark:border-rose-900 ring-2 ring-rose-500/5';
              heatmapBgClass = 'bg-gradient-to-br from-white to-rose-50/10 dark:from-slate-900 dark:to-rose-950/10';
            } else if (isMedium) {
              heatmapBorderClass = 'border-amber-400 dark:border-amber-900 ring-2 ring-amber-500/5';
              heatmapBgClass = 'bg-gradient-to-br from-white to-amber-50/10 dark:from-slate-900 dark:to-amber-950/10';
            } else if (isLow) {
              heatmapBorderClass = 'border-emerald-400 dark:border-emerald-900 ring-2 ring-emerald-500/5';
              heatmapBgClass = 'bg-gradient-to-br from-white to-emerald-50/10 dark:from-slate-900 dark:to-emerald-950/10';
            } else if (isEmpty) {
              heatmapBorderClass = 'border-blue-400 dark:border-blue-900 ring-2 ring-blue-500/5';
              heatmapBgClass = 'bg-gradient-to-br from-white to-blue-50/10 dark:from-slate-900 dark:to-blue-950/10';
            }
          }

          return (
            <TiltCard 
              key={room.id}
              className={`${heatmapBgClass} ${heatmapBorderClass} rounded-2xl border shadow-sm p-6 hover:shadow-md transition-all flex flex-col justify-between`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-gray-50 dark:bg-slate-800/80 rounded-xl text-gray-700 dark:text-gray-300">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    room.status === 'Available'
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
                      : room.status === 'Full'
                      ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400'
                      : 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400'
                  }`}>
                    {room.status}
                  </span>
                </div>

                <div className="flex justify-between items-baseline">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Room {room.roomNumber}</h3>
                  {isHeatmapActive && (
                    <span className={`text-xs font-mono font-extrabold ${isHigh ? 'text-rose-600' : isMedium ? 'text-amber-500' : isLow ? 'text-emerald-500' : 'text-blue-500'}`}>
                      {Math.round(occupancyRate)}% Load
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold">{room.building}</p>

                <div className="mt-4 grid grid-cols-2 gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-gray-450" />
                    <span>Floor {room.floor}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-gray-450" />
                    <span>{remainingSeats} seats free</span>
                  </div>
                </div>
              </div>

              {/* Progress scale with animated capacity bar & soft glow */}
              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-800/80">
                <div className="flex justify-between items-center text-xs text-gray-400 mb-2">
                  <span className="font-extrabold uppercase tracking-widest text-[10px] text-slate-500 dark:text-slate-400">Live Capacity</span>
                  <span className="font-black text-slate-800 dark:text-slate-200">
                    {room.occupiedSeats} / {room.capacity} seats
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-200/60 dark:border-slate-700/60">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      room.status === 'Maintenance' 
                        ? 'bg-slate-400' 
                        : isHigh
                        ? 'bg-gradient-to-r from-rose-500 to-red-600 shadow-[0_0_10px_rgba(244,63,94,0.6)]' 
                        : isMedium
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 shadow-[0_0_10px_rgba(245,158,11,0.6)]' 
                        : 'bg-gradient-to-r from-emerald-500 to-teal-500 shadow-[0_0_10px_rgba(16,185,129,0.6)]'
                    }`}
                    style={{ width: `${room.status === 'Maintenance' ? 0 : Math.max(5, occupancyRate)}%` }}
                  />
                </div>
              </div>
            </TiltCard>
          );
        })}
      </div>

      {/* Add Room Modal Overlay */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full border border-gray-150 dark:border-slate-800 p-6 shadow-2xl relative animate-fade-in">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Add Exam Venue</h2>
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Room Number / Name</label>
                <input 
                  type="text" required value={newRoomNo} onChange={(e) => setNewRoomNo(e.target.value)} placeholder="e.g. 402, Hall C"
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Building Name</label>
                <input 
                  type="text" required value={newBuilding} onChange={(e) => setNewBuilding(e.target.value)} placeholder="e.g. IT Block C"
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Floor</label>
                  <input 
                    type="number" required value={newFloor} onChange={(e) => setNewFloor(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-600 dark:text-gray-400 mb-1">Capacity (Default 60)</label>
                  <input 
                    type="number" required value={newCapacity} onChange={(e) => setNewCapacity(Number(e.target.value))}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-2.5 rounded-xl outline-none focus:border-violet-500 text-gray-900 dark:text-white"
                  />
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
                  className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-semibold cursor-pointer"
                >
                  Save Venue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
