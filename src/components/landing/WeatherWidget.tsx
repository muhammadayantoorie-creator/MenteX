import React, { useState, useEffect } from 'react';
import { Sun, Cloud, Wind, Droplets, CloudRain, MapPin, Clock } from 'lucide-react';

interface WeatherWidgetProps {
  compact?: boolean;
}

export default function WeatherWidget({ compact = false }: WeatherWidgetProps) {
  const [time, setTime] = useState<string>('');
  const [date, setDate] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setDate(now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  if (compact) {
    return (
      <div 
        className="bg-[#DFF8EB]/80 hover:bg-[#DFF8EB] border border-[#B3E3CA] px-2 sm:px-2.5 py-1 rounded-xl flex items-center gap-1.5 text-xs font-mono transition-all shadow-2xs cursor-pointer shrink-0"
        title={`NUTECH Islamabad • ${date} • Humidity: 45% • Wind: 12km/h`}
      >
        <div className="flex items-center gap-1">
          <Sun className="w-3.5 h-3.5 text-[#F59E0B] animate-spin-slow shrink-0" />
          <span className="text-[#2E7D5B] font-black text-[11px] sm:text-xs">28°C</span>
        </div>
        <span className="text-[#B3E3CA] font-sans">|</span>
        <div className="flex items-center gap-1 text-[#374151]">
          <Clock className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
          <span className="font-bold text-[10px] sm:text-[11px] text-[#1F2937] whitespace-nowrap">
            {time || '09:37 AM'}
          </span>
        </div>
        <div className="hidden xs:flex items-center gap-1 text-[10px] text-[#6B7280] pl-1 border-l border-[#B3E3CA]">
          <MapPin className="w-2.5 h-2.5 text-[#2E7D5B]" />
          <span className="whitespace-nowrap">Islamabad</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-[#E6EFE9] shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-3 text-xs">
      
      {/* Location & Time */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
          <Sun className="w-4.5 h-4.5 animate-spin-slow text-[#F59E0B]" />
        </div>
        <div>
          <div className="flex items-center gap-1 text-[#1F2937] font-black">
            <MapPin className="w-3 h-3 text-[#2E7D5B]" />
            <span>NUTECH Campus, Islamabad</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#4B5563] mt-0.5">
            <Clock className="w-3 h-3 text-[#D97706]" />
            <span>{date} • <strong className="text-[#1F2937]">{time || '09:37 AM'}</strong></span>
          </div>
        </div>
      </div>

      {/* Temp & Weather Metrics */}
      <div className="flex items-center gap-3 text-[11px] font-semibold text-[#4B5563] border-l border-[#E6EFE9] pl-3">
        
        <div className="flex items-center gap-1">
          <span className="text-base font-black text-[#1F2937]">28°C</span>
          <span className="text-[10px] text-gray-400 font-mono">/ 82°F</span>
        </div>

        <div className="flex items-center gap-1 text-[#4B5563]" title="Humidity">
          <Droplets className="w-3.5 h-3.5 text-blue-500" />
          <span>45% Hum</span>
        </div>

        <div className="flex items-center gap-1 text-[#4B5563]" title="Wind Speed">
          <Wind className="w-3.5 h-3.5 text-[#2E7D5B]" />
          <span>12 km/h</span>
        </div>

        <div className="flex items-center gap-1 text-[#4B5563]" title="Rain Probability">
          <CloudRain className="w-3.5 h-3.5 text-indigo-500" />
          <span>10% Rain</span>
        </div>

      </div>

    </div>
  );
}
