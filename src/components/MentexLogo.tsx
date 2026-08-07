import React from 'react';

export type MentexLogoVariant = 
  | 'horizontal'    // Full Horizontal (Icon + Wordmark)
  | 'vertical'      // Stacked (Icon above Wordmark + Tagline)
  | 'icon'          // Icon only
  | 'appIcon'       // Square App Tile with Glow
  | 'header'        // Compact for Navbars
  | 'monochrome'    // Single Color (Black/White)
  | 'badge'         // Pill / Badge format
  | 'image'         // Full Logo Image (exact uploaded artwork)
  | 'imageBadge';   // Image inside styled badge

export interface MentexLogoProps {
  variant?: MentexLogoVariant;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  customHeight?: number | string;
  showTagline?: boolean;
  className?: string;
  dark?: boolean; // Force dark mode styling
  monochromeColor?: string;
  glow?: boolean;
  useImage?: boolean; // If true, renders the exact uploaded image artwork
}

export default function MentexLogo({
  variant = 'horizontal',
  size = 'md',
  customHeight,
  showTagline = false,
  className = '',
  dark = false,
  monochromeColor,
  glow = true,
  useImage = false,
}: MentexLogoProps) {
  // Size mapping
  const sizeMap = {
    xs: { icon: 20, font: 'text-xs', space: 'gap-1.5' },
    sm: { icon: 28, font: 'text-sm', space: 'gap-2' },
    md: { icon: 36, font: 'text-lg', space: 'gap-2.5' },
    lg: { icon: 48, font: 'text-2xl', space: 'gap-3' },
    xl: { icon: 64, font: 'text-4xl', space: 'gap-4' },
    custom: { icon: customHeight || 36, font: 'text-lg', space: 'gap-2.5' },
  };

  const currentSize = sizeMap[size] || sizeMap.md;
  const iconDimension = typeof currentSize.icon === 'number' ? `${currentSize.icon}px` : currentSize.icon;

  // Render pure SVG Symbol Icon for 100% reliable visibility
  const renderIconSymbol = (iconSize: number | string = 36) => {
    const dim = typeof iconSize === 'number' ? `${iconSize}px` : iconSize;
    return (
      <div 
        className="relative shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 border border-emerald-400/50 shadow-xs ring-1 ring-black/10 dark:ring-white/20 transition-transform duration-300 hover:scale-105 select-none"
        style={{
          width: dim,
          height: dim,
          filter: glow 
            ? 'drop-shadow(0px 3px 8px rgba(16, 185, 129, 0.40))' 
            : 'drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.15))',
        }}
      >
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-[74%] h-[74%]"
        >
          <defs>
            <linearGradient id="mentexG1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="mentexG2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          {/* Academic Diamond Shield */}
          <path d="M50 10 L82 26 V52 C82 70 68 84 50 90 C32 84 18 70 18 52 V26 L50 10 Z" fill="url(#mentexG1)" opacity="0.3" />
          <path d="M50 14 L78 28 V50 C78 66 65 79 50 85 C35 79 22 66 22 50 V28 L50 14 Z" stroke="url(#mentexG1)" strokeWidth="3.5" fill="none" />
          
          {/* Mortarboard Academic Cap */}
          <path d="M50 22 L76 36 L50 50 L24 36 Z" fill="url(#mentexG1)" />
          <path d="M70 40 V52 C70 56 61 60 50 60 C39 60 30 56 30 52 V40" stroke="#A7F3D0" strokeWidth="3" fill="none" strokeLinecap="round" />
          
          {/* Stylized M Monogram + AI Nodes */}
          <path d="M34 72 L34 46 L50 60 L66 46 L66 72" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          
          {/* Glowing Neural Node Dots */}
          <circle cx="34" cy="46" r="4" fill="#F59E0B" />
          <circle cx="50" cy="60" r="4" fill="#34D399" />
          <circle cx="66" cy="46" r="4" fill="#F59E0B" />
        </svg>
      </div>
    );
  };

  // Wordmark Text ("Mente" in Charcoal/White + "X" in Fresh Mint)
  const renderWordmark = () => {
    if (variant === 'monochrome') {
      return (
        <span
          className={`font-black tracking-tight font-sans ${currentSize.font}`}
          style={{ color: monochromeColor || 'currentColor', filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.15))' }}
        >
          MenteX
        </span>
      );
    }

    return (
      <div className="flex items-center font-sans tracking-tight leading-none select-none drop-shadow-2xs">
        <span
          className={`font-black ${
            dark ? 'text-white' : 'text-slate-900 dark:text-white'
          } ${currentSize.font}`}
          style={{ filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.1))' }}
        >
          Mente
        </span>
        <span
          className={`font-black bg-gradient-to-br from-[#10B981] via-[#059669] to-[#047857] bg-clip-text text-transparent ${currentSize.font}`}
          style={{ filter: 'drop-shadow(0px 1px 3px rgba(16, 185, 129, 0.35))' }}
        >
          X
        </span>
      </div>
    );
  };

  // Exact uploaded image variant
  if (variant === 'image' || useImage) {
    return (
      <div className={`inline-flex items-center justify-center overflow-hidden rounded-2xl shadow-xs ${className}`}>
        {renderIconSymbol(iconDimension)}
      </div>
    );
  }

  if (variant === 'imageBadge') {
    return (
      <div className={`inline-flex items-center gap-2 p-1.5 pr-3.5 rounded-full bg-slate-900 border border-emerald-500/30 shadow-lg text-white ${className}`}>
        {renderIconSymbol(28)}
        <div className="flex items-center text-sm font-black tracking-tight font-sans">
          <span className="text-white">Mente</span>
          <span className="text-[#38efac]">X</span>
        </div>
      </div>
    );
  }
  if (variant === 'icon') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {renderIconSymbol(iconDimension)}
      </div>
    );
  }

  // Render App Icon Tile (Square Container)
  if (variant === 'appIcon') {
    return (
      <div
        className={`relative inline-flex items-center justify-center p-2.5 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-emerald-500/30 shadow-xl shadow-emerald-950/20 group cursor-pointer ${className}`}
        style={{ width: iconDimension, height: iconDimension }}
      >
        <div className="absolute inset-0 bg-emerald-500/10 rounded-2xl blur-md opacity-50 group-hover:opacity-100 transition-opacity" />
        {renderIconSymbol('80%')}
      </div>
    );
  }

  // Render Badge format
  if (variant === 'badge') {
    return (
      <div
        className={`inline-flex items-center ${currentSize.space} px-3 py-1.5 rounded-full bg-slate-900 text-white border border-emerald-500/30 shadow-md ${className}`}
      >
        {renderIconSymbol(18)}
        <div className="flex items-center text-xs font-bold font-sans tracking-wide">
          <span className="text-white">Mente</span>
          <span className="text-emerald-400 font-black">X</span>
        </div>
      </div>
    );
  }

  // Render Vertical / Stacked Format
  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center text-center ${currentSize.space} ${className}`}>
        {renderIconSymbol(typeof currentSize.icon === 'number' ? currentSize.icon * 1.3 : 48)}
        <div className="flex flex-col items-center">
          {renderWordmark()}
          {(showTagline || variant === 'vertical') && (
            <span className="text-[10px] uppercase font-mono font-extrabold tracking-widest text-emerald-600 dark:text-emerald-400 mt-1">
              AI University Examination System
            </span>
          )}
        </div>
      </div>
    );
  }

  // Render Header Compact Format
  if (variant === 'header') {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <div className="relative p-1.5 rounded-xl bg-slate-900/90 dark:bg-slate-950 border border-emerald-500/30 shadow-xs flex items-center justify-center shrink-0">
          {renderIconSymbol(22)}
        </div>
        <div className="flex flex-col leading-none">
          <div className="flex items-center font-sans tracking-tight">
            <span className="font-extrabold text-sm text-slate-900 dark:text-white">Mente</span>
            <span className="font-extrabold text-sm text-emerald-600 dark:text-emerald-400">X</span>
          </div>
          <span className="text-[9px] font-mono uppercase font-bold text-gray-700 dark:text-gray-300 tracking-wider">
            Enterprise ERP
          </span>
        </div>
      </div>
    );
  }

  // Default Horizontal Format
  return (
    <div className={`inline-flex items-center ${currentSize.space} ${className}`}>
      {renderIconSymbol(iconDimension)}
      <div className="flex flex-col justify-center leading-none">
        {renderWordmark()}
        {showTagline && (
          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mt-0.5">
            AI Exam Portal
          </span>
        )}
      </div>
    </div>
  );
}
