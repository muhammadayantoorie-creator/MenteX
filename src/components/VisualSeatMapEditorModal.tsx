import React, { useState } from 'react';
import { 
  Grid, Move, RotateCcw, RotateCw, ZoomIn, ZoomOut, Maximize2, 
  Undo, Redo, RefreshCw, Printer, Download, Save, X, Eye, 
  DoorOpen, LogOut, ShieldAlert, Check, User, Info, Sliders 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Room } from '../types';

interface VisualSeatMapEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom: Room | null;
  onSaveLayout?: (room: Room, layout: VisualSeat[][]) => void;
}

export type SeatStatus = 'AVAILABLE' | 'OCCUPIED' | 'RESERVED' | 'DISABLED';

export interface VisualSeat {
  id: string;
  row: number;
  col: number;
  seatNumber: string;
  status: SeatStatus;
  department?: string;
  studentName?: string;
}

export default function VisualSeatMapEditorModal({
  isOpen,
  onClose,
  selectedRoom,
  onSaveLayout,
}: VisualSeatMapEditorModalProps) {
  const [rows, setRows] = useState<number>(6);
  const [cols, setCols] = useState<number>(8);
  const [rotation, setRotation] = useState<number>(0);
  const [zoom, setZoom] = useState<number>(100);
  const [selectedTool, setSelectedTool] = useState<SeatStatus>('AVAILABLE');
  const [history, setHistory] = useState<VisualSeat[][][]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);

  // Initialize seat grid
  const [grid, setGrid] = useState<VisualSeat[][]>(() => {
    const initialGrid: VisualSeat[][] = [];
    let counter = 1;
    for (let r = 0; r < 6; r++) {
      const rowArr: VisualSeat[] = [];
      for (let c = 0; c < 8; c++) {
        rowArr.push({
          id: `seat-${r}-${c}`,
          row: r + 1,
          col: c + 1,
          seatNumber: `S-${counter++}`,
          status: (r === 0 && c % 2 === 0) ? 'OCCUPIED' : (r === 5 && c === 7) ? 'DISABLED' : 'AVAILABLE',
        });
      }
      initialGrid.push(rowArr);
    }
    return initialGrid;
  });

  if (!isOpen) return null;

  const handleSeatClick = (rIdx: number, cIdx: number) => {
    const newGrid = grid.map((row, r) =>
      row.map((seat, c) => {
        if (r === rIdx && c === cIdx) {
          return { ...seat, status: selectedTool };
        }
        return seat;
      })
    );
    setGrid(newGrid);
  };

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleAutoArrange = () => {
    let seatNum = 1;
    const newGrid = grid.map((row, r) =>
      row.map((seat, c) => ({
        ...seat,
        seatNumber: `A-${seatNum++}`,
        status: (r + c) % 3 === 0 ? 'OCCUPIED' : 'AVAILABLE',
      }))
    );
    setGrid(newGrid);
  };

  const handleReset = () => {
    let seatNum = 1;
    const newGrid = grid.map((row, r) =>
      row.map((seat, c) => ({
        ...seat,
        seatNumber: `R-${seatNum++}`,
        status: 'AVAILABLE',
      }))
    );
    setGrid(newGrid);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-5xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[88vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 via-orange-950 to-slate-900 p-5 text-white flex justify-between items-center shrink-0 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-600/20 text-orange-400 border border-orange-500/30 flex items-center justify-center">
                <Grid className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold flex items-center gap-2">
                  Visual Classroom Seat Map Editor
                  <span className="text-[10px] bg-orange-600/30 text-orange-300 border border-orange-500/30 px-2 py-0.5 rounded-full font-mono">
                    {selectedRoom ? `Room ${selectedRoom.roomNumber}` : 'Hall 101'}
                  </span>
                </h3>
                <p className="text-[11px] text-gray-400">Drag & Drop, Room Rotations, Safety Landmark Controls & Printing</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Editor Control Toolbar */}
          <div className="p-3 bg-slate-50 dark:bg-slate-850 border-b border-gray-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
            {/* Tool selectors */}
            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-800 p-1 rounded-xl border border-gray-200 dark:border-slate-700">
              <span className="text-[10px] font-bold text-gray-400 px-2 uppercase">Paint Mode:</span>
              {(['AVAILABLE', 'OCCUPIED', 'RESERVED', 'DISABLED'] as SeatStatus[]).map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedTool(st)}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[10px] transition-all cursor-pointer ${
                    selectedTool === st
                      ? st === 'AVAILABLE'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : st === 'OCCUPIED'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : st === 'RESERVED'
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'bg-rose-600 text-white shadow-xs'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Transform Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleRotate}
                className="p-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-orange-500 rounded-xl font-bold flex items-center gap-1 text-gray-700 dark:text-gray-200 cursor-pointer"
                title="Rotate Room 90°"
              >
                <RotateCw className="w-3.5 h-3.5 text-orange-500" />
                <span>Rotate ({rotation}°)</span>
              </button>

              <div className="flex items-center bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-2 py-1 gap-1">
                <button
                  onClick={() => setZoom((z) => Math.max(70, z - 10))}
                  className="p-1 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono font-bold text-[10px] w-8 text-center">{zoom}%</span>
                <button
                  onClick={() => setZoom((z) => Math.min(130, z + 10))}
                  className="p-1 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={handleAutoArrange}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl transition-all flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Auto Arrange
              </button>

              <button
                onClick={handleReset}
                className="px-3 py-1.5 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 text-gray-800 dark:text-gray-200 font-bold rounded-xl transition-all cursor-pointer"
              >
                Reset
              </button>
            </div>

            {/* Output Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Layout
              </button>
            </div>
          </div>

          {/* Interactive Canvas Stage */}
          <div className="flex-1 p-6 bg-slate-100 dark:bg-slate-950/80 overflow-auto flex items-center justify-center relative">
            <div
              style={{ transform: `scale(${zoom / 100}) rotate(${rotation}deg)` }}
              className="transition-all duration-300 bg-white dark:bg-slate-900 p-8 rounded-3xl border-2 border-dashed border-gray-300 dark:border-slate-800 shadow-xl max-w-full flex flex-col items-center gap-6"
            >
              {/* Teacher Desk Landmark */}
              <div className="w-full max-w-md py-2.5 bg-gradient-to-r from-slate-800 to-slate-900 text-white font-black text-center rounded-2xl tracking-widest uppercase border border-slate-700 shadow-md flex items-center justify-center gap-2">
                <User className="w-4 h-4 text-orange-400" />
                Invigilator Podium / Teacher Desk
              </div>

              {/* Entrance & Exits */}
              <div className="w-full flex justify-between text-[10px] font-bold">
                <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-lg flex items-center gap-1 border border-emerald-300/40">
                  <DoorOpen className="w-3.5 h-3.5" /> Entrance
                </span>
                <span className="px-3 py-1 bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 rounded-lg flex items-center gap-1 border border-rose-300/40">
                  <ShieldAlert className="w-3.5 h-3.5" /> Emergency Exit
                </span>
              </div>

              {/* Grid matrix */}
              <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
                {grid.map((rowArr, rIdx) =>
                  rowArr.map((seat, cIdx) => (
                    <button
                      key={seat.id}
                      onClick={() => handleSeatClick(rIdx, cIdx)}
                      className={`w-12 h-12 rounded-2xl border-2 flex flex-col items-center justify-center font-mono transition-all duration-150 cursor-pointer shadow-2xs hover:scale-105 ${
                        seat.status === 'AVAILABLE'
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-300'
                          : seat.status === 'OCCUPIED'
                          ? 'bg-blue-600 border-blue-700 text-white shadow-md'
                          : seat.status === 'RESERVED'
                          ? 'bg-amber-400 border-amber-500 text-slate-950 font-bold'
                          : 'bg-rose-100 dark:bg-rose-950/60 border-rose-400 text-rose-600 dark:text-rose-400 line-through'
                      }`}
                    >
                      <span className="text-[10px] font-bold">{seat.seatNumber}</span>
                      <span className="text-[8px] opacity-80 uppercase font-mono">{seat.status[0]}</span>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Color Legend Footer */}
          <div className="p-3 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 flex items-center justify-between text-[11px] shrink-0">
            <div className="flex items-center gap-4">
              <span className="font-bold text-gray-500">Seat Legend:</span>
              <span className="flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                <span className="w-3 h-3 rounded-full bg-emerald-500" /> Available
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-blue-600 dark:text-blue-400">
                <span className="w-3 h-3 rounded-full bg-blue-600" /> Occupied
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
                <span className="w-3 h-3 rounded-full bg-amber-500" /> Reserved
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-rose-600 dark:text-rose-400">
                <span className="w-3 h-3 rounded-full bg-rose-500" /> Disabled
              </span>
            </div>

            <div className="text-gray-400 font-mono">
              Total Seats: {grid.length * grid[0].length} | Active: {grid.flat().filter((s) => s.status !== 'DISABLED').length}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
