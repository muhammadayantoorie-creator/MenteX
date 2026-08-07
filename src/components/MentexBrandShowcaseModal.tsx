import React, { useState } from 'react';
import { 
  X, Download, Copy, Check, Palette, Sparkles, Layers, ShieldCheck, 
  FileCode, Moon, Sun, Monitor, CheckCircle2, Sliders, ExternalLink, RefreshCw 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import MentexLogo, { MentexLogoVariant } from './MentexLogo';

interface MentexBrandShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MentexBrandShowcaseModal({
  isOpen,
  onClose,
}: MentexBrandShowcaseModalProps) {
  const [activeTab, setActiveTab] = useState<'variants' | 'colors' | 'typography' | 'guidelines'>('variants');
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark' | 'transparent'>('dark');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  // Brand Color Tokens
  const brandColors = [
    { name: 'Fresh Mint (Primary)', hex: '#10B981', rgb: '16, 185, 129', class: 'bg-[#10B981]', usage: 'Primary Brand Icon, Active Accents, Success Indicators' },
    { name: 'Deep Emerald', hex: '#059669', rgb: '5, 150, 105', class: 'bg-[#059669]', usage: 'Gradient Anchors, Active Buttons, Portal Highlights' },
    { name: 'Midnight Navy', hex: '#0F172A', rgb: '15, 23, 42', class: 'bg-[#0F172A]', usage: 'App Dark Containers, Appbar Backgrounds, High-Contrast Cards' },
    { name: 'Deep Charcoal (Text)', hex: '#1E293B', rgb: '30, 41, 59', class: 'bg-[#1E293B]', usage: '"Mente" Typography in Light Theme, Primary Body Headings' },
    { name: 'Sunrise Gold (Accent)', hex: '#F59E0B', rgb: '245, 158, 11', class: 'bg-[#F59E0B]', usage: 'Circuit Node Dots, AI Copilot Highlights, Live Exam Alerts' },
    { name: 'Pure Canvas White', hex: '#FFFFFF', rgb: '255, 255, 255', class: 'bg-white border border-gray-200', usage: 'Card Backgrounds, Crisp Vector Clean Spaces' },
  ];

  // SVG Export Code Snippet Generator
  const getSvgCodeForVariant = (variant: MentexLogoVariant) => {
    return `<svg width="180" height="48" viewBox="0 0 200 50" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="mentexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="50%" stop-color="#10B981"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
  </defs>
  <!-- MenteX AI Circuit Symbol -->
  <rect x="10" y="8" width="8" height="34" rx="4" fill="url(#mentexGradient)"/>
  <rect x="38" y="8" width="8" height="34" rx="4" fill="url(#mentexGradient)"/>
  <path d="M14 8 L28 32 C29 34 31 34 32 32 L34 28" fill="url(#mentexGradient)"/>
  <path d="M42 8 L28 32 C27 34 25 34 24 32 L22 28" fill="url(#mentexGradient)"/>
  <path d="M26 26 L34 14 H38" stroke="#A7F3D0" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="38" cy="14" r="2" fill="#F59E0B"/>
  <!-- MenteX Typography -->
  <text x="56" y="32" font-family="Inter, sans-serif" font-weight="900" font-size="22" fill="#0F172A">Mente</text>
  <text x="128" y="32" font-family="Inter, sans-serif" font-weight="900" font-size="22" fill="#10B981">X</text>
</svg>`;
  };

  const handleCopyCode = (variant: MentexLogoVariant) => {
    const code = getSvgCodeForVariant(variant);
    navigator.clipboard.writeText(code);
    setCopiedCode(variant);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-5xl w-full border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-xs"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 p-6 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 border-b border-emerald-500/20">
            <div className="flex items-center gap-3.5">
              <MentexLogo variant="appIcon" size="md" />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black tracking-tight text-white">MenteX Brand System & Identity Assets</h2>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] font-bold">
                    v2.5 Release
                  </span>
                </div>
                <p className="text-gray-400 text-xs mt-0.5 font-medium">
                  Official AI-Powered University Examination Management Brand Standard
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Theme Preview Switcher */}
              <div className="bg-slate-800/80 p-1 rounded-xl border border-slate-700 flex items-center gap-1">
                <button
                  onClick={() => setPreviewTheme('dark')}
                  className={`p-1.5 rounded-lg font-bold flex items-center gap-1 text-[11px] transition-all cursor-pointer ${
                    previewTheme === 'dark' ? 'bg-emerald-600 text-white shadow-xs' : 'text-gray-400 hover:text-white'
                  }`}
                  title="Dark Background Preview"
                >
                  <Moon className="w-3.5 h-3.5" /> Dark
                </button>
                <button
                  onClick={() => setPreviewTheme('light')}
                  className={`p-1.5 rounded-lg font-bold flex items-center gap-1 text-[11px] transition-all cursor-pointer ${
                    previewTheme === 'light' ? 'bg-emerald-600 text-white shadow-xs' : 'text-gray-400 hover:text-white'
                  }`}
                  title="Light Background Preview"
                >
                  <Sun className="w-3.5 h-3.5" /> Light
                </button>
              </div>

              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-slate-100 dark:bg-slate-950 px-6 pt-3 pb-0 border-b border-gray-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('variants')}
              className={`px-4 py-2.5 font-extrabold text-xs rounded-t-xl border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === 'variants'
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 shadow-xs'
                  : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" /> Logo Variants & Assets
            </button>

            <button
              onClick={() => setActiveTab('colors')}
              className={`px-4 py-2.5 font-extrabold text-xs rounded-t-xl border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === 'colors'
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 shadow-xs'
                  : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Palette className="w-4 h-4" /> Enterprise Color Palette
            </button>

            <button
              onClick={() => setActiveTab('typography')}
              className={`px-4 py-2.5 font-extrabold text-xs rounded-t-xl border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === 'typography'
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 shadow-xs'
                  : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <FileCode className="w-4 h-4" /> Typography & Lockups
            </button>

            <button
              onClick={() => setActiveTab('guidelines')}
              className={`px-4 py-2.5 font-extrabold text-xs rounded-t-xl border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === 'guidelines'
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 shadow-xs'
                  : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> Brand Guidelines & Rules
            </button>
          </div>

          {/* Modal Body Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* TAB 1: LOGO VARIANTS */}
            {activeTab === 'variants' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                      Official MenteX Master Brand Lockups
                    </h3>
                    <p className="text-gray-500 text-xs mt-0.5">
                      Integrated circuit geometry embedded in letter 'M' representing AI, security, and university innovation.
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                    Vector Scale Perfect
                  </span>
                </div>

                {/* Grid of Variants */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  
                  {/* Variant 1: Full Horizontal */}
                  <div className={`p-5 rounded-2xl border transition-all ${
                    previewTheme === 'dark'
                      ? 'bg-slate-950 border-slate-800 text-white'
                      : 'bg-slate-50 border-gray-200 text-slate-900'
                  }`}>
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-extrabold text-[11px] uppercase tracking-wider text-emerald-500">
                        1. Full Horizontal Logo
                      </span>
                      <button
                        onClick={() => handleCopyCode('horizontal')}
                        className="p-1.5 hover:bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-400 cursor-pointer flex items-center gap-1 text-[10px] font-bold"
                      >
                        {copiedCode === 'horizontal' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedCode === 'horizontal' ? 'Copied' : 'SVG Code'}
                      </button>
                    </div>
                    <div className="h-28 flex items-center justify-center border border-dashed border-gray-300 dark:border-slate-800 rounded-xl p-4">
                      <MentexLogo variant="horizontal" size="lg" showTagline dark={previewTheme === 'dark'} />
                    </div>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400 mt-3 font-medium">
                      Primary lockup for website landing pages, formal headers, and enterprise presentation decks.
                    </p>
                  </div>

                  {/* Variant 2: Header Compact */}
                  <div className={`p-5 rounded-2xl border transition-all ${
                    previewTheme === 'dark'
                      ? 'bg-slate-950 border-slate-800 text-white'
                      : 'bg-slate-50 border-gray-200 text-slate-900'
                  }`}>
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-extrabold text-[11px] uppercase tracking-wider text-emerald-500">
                        2. Website Header Version
                      </span>
                      <button
                        onClick={() => handleCopyCode('header')}
                        className="p-1.5 hover:bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-400 cursor-pointer flex items-center gap-1 text-[10px] font-bold"
                      >
                        {copiedCode === 'header' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedCode === 'header' ? 'Copied' : 'SVG Code'}
                      </button>
                    </div>
                    <div className="h-28 flex items-center justify-center border border-dashed border-gray-300 dark:border-slate-800 rounded-xl p-4">
                      <MentexLogo variant="header" dark={previewTheme === 'dark'} />
                    </div>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400 mt-3 font-medium">
                      Optimized for top appbars, persistent sidebars, and high-density portal navigation.
                    </p>
                  </div>

                  {/* Variant 3: Square App Icon */}
                  <div className={`p-5 rounded-2xl border transition-all ${
                    previewTheme === 'dark'
                      ? 'bg-slate-950 border-slate-800 text-white'
                      : 'bg-slate-50 border-gray-200 text-slate-900'
                  }`}>
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-extrabold text-[11px] uppercase tracking-wider text-emerald-500">
                        3. Square App Tile Icon
                      </span>
                      <button
                        onClick={() => handleCopyCode('appIcon')}
                        className="p-1.5 hover:bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-400 cursor-pointer flex items-center gap-1 text-[10px] font-bold"
                      >
                        {copiedCode === 'appIcon' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedCode === 'appIcon' ? 'Copied' : 'SVG Code'}
                      </button>
                    </div>
                    <div className="h-28 flex items-center justify-center border border-dashed border-gray-300 dark:border-slate-800 rounded-xl p-4">
                      <MentexLogo variant="appIcon" size="custom" customHeight={56} />
                    </div>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400 mt-3 font-medium">
                      Designed for mobile app launchers, favicons, browser tab icons, and social media avatars.
                    </p>
                  </div>

                  {/* Variant 4: Vertical Stacked */}
                  <div className={`p-5 rounded-2xl border transition-all ${
                    previewTheme === 'dark'
                      ? 'bg-slate-950 border-slate-800 text-white'
                      : 'bg-slate-50 border-gray-200 text-slate-900'
                  }`}>
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-extrabold text-[11px] uppercase tracking-wider text-emerald-500">
                        4. Vertical Stacked
                      </span>
                      <button
                        onClick={() => handleCopyCode('vertical')}
                        className="p-1.5 hover:bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-400 cursor-pointer flex items-center gap-1 text-[10px] font-bold"
                      >
                        {copiedCode === 'vertical' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedCode === 'vertical' ? 'Copied' : 'SVG Code'}
                      </button>
                    </div>
                    <div className="h-28 flex items-center justify-center border border-dashed border-gray-300 dark:border-slate-800 rounded-xl p-4">
                      <MentexLogo variant="vertical" size="sm" showTagline dark={previewTheme === 'dark'} />
                    </div>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400 mt-3 font-medium">
                      Ideal for splash screens, centered authentication screens, and print examination watermarks.
                    </p>
                  </div>

                  {/* Variant 5: Pure Symbol / Icon Only */}
                  <div className={`p-5 rounded-2xl border transition-all ${
                    previewTheme === 'dark'
                      ? 'bg-slate-950 border-slate-800 text-white'
                      : 'bg-slate-50 border-gray-200 text-slate-900'
                  }`}>
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-extrabold text-[11px] uppercase tracking-wider text-emerald-500">
                        5. Standalone Symbol Icon
                      </span>
                      <button
                        onClick={() => handleCopyCode('icon')}
                        className="p-1.5 hover:bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-400 cursor-pointer flex items-center gap-1 text-[10px] font-bold"
                      >
                        {copiedCode === 'icon' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedCode === 'icon' ? 'Copied' : 'SVG Code'}
                      </button>
                    </div>
                    <div className="h-28 flex items-center justify-center border border-dashed border-gray-300 dark:border-slate-800 rounded-xl p-4">
                      <MentexLogo variant="icon" size="custom" customHeight={52} />
                    </div>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400 mt-3 font-medium">
                      Minimalist symbol for inline AI status indicators, chat copilots, and QR watermark seals.
                    </p>
                  </div>

                  {/* Variant 6: Monochrome Version */}
                  <div className={`p-5 rounded-2xl border transition-all ${
                    previewTheme === 'dark'
                      ? 'bg-slate-950 border-slate-800 text-white'
                      : 'bg-slate-50 border-gray-200 text-slate-900'
                  }`}>
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-extrabold text-[11px] uppercase tracking-wider text-emerald-500">
                        6. Monochrome High-Contrast
                      </span>
                      <button
                        onClick={() => handleCopyCode('monochrome')}
                        className="p-1.5 hover:bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-400 cursor-pointer flex items-center gap-1 text-[10px] font-bold"
                      >
                        {copiedCode === 'monochrome' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedCode === 'monochrome' ? 'Copied' : 'SVG Code'}
                      </button>
                    </div>
                    <div className="h-28 flex items-center justify-center border border-dashed border-gray-300 dark:border-slate-800 rounded-xl p-4">
                      <MentexLogo
                        variant="monochrome"
                        size="md"
                        monochromeColor={previewTheme === 'dark' ? '#FFFFFF' : '#0F172A'}
                      />
                    </div>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400 mt-3 font-medium">
                      Single-tone vector for laser printing, thermal admit card printers, and embossed diplomas.
                    </p>
                  </div>

                </div>
              </div>
            )}

            {/* TAB 2: COLOR PALETTE */}
            {activeTab === 'colors' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                    Enterprise Color Palette Specification
                  </h3>
                  <p className="text-gray-500 text-xs mt-0.5">
                    Carefully tuned hex colors designed to communicate security, precision, intelligence, and clarity.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {brandColors.map((color, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-slate-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-2xl flex flex-col justify-between space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl shadow-md ${color.class} shrink-0`} />
                        <div>
                          <h4 className="font-extrabold text-xs text-gray-900 dark:text-white">{color.name}</h4>
                          <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 font-bold block">
                            {color.hex}
                          </span>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-gray-200/60 dark:border-slate-800 text-[10px] text-gray-500">
                        <span className="font-bold block text-gray-700 dark:text-gray-300 mb-0.5">Primary Application:</span>
                        {color.usage}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: TYPOGRAPHY */}
            {activeTab === 'typography' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                    Typography & Structural Wordmark
                  </h3>
                  <p className="text-gray-500 text-xs mt-0.5">
                    "Mente" in Deep Charcoal represents stability and cognitive intelligence; "X" in Fresh Mint represents technological speed and innovation.
                  </p>
                </div>

                <div className="p-6 bg-slate-950 text-white rounded-2xl border border-slate-800 space-y-6">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-6">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-widest block mb-1">
                        Display Font Pairing
                      </span>
                      <h2 className="text-3xl font-black tracking-tight">
                        Plus Jakarta Sans / Inter <span className="text-emerald-400">900 Black</span>
                      </h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <MentexLogo variant="horizontal" size="lg" dark />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-300">
                    <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
                      <span className="font-bold text-white block mb-1">Wordmark Kerning & Tracking:</span>
                      <p className="text-gray-400 text-[11px]">
                        Letter spacing set to <code className="text-emerald-300 font-mono">-0.03em</code> to maintain dense, authoritative enterprise proportions without crowding.
                      </p>
                    </div>

                    <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
                      <span className="font-bold text-white block mb-1">Gradient Specification for "X":</span>
                      <p className="text-gray-400 text-[11px]">
                        Linear angle at <code className="text-emerald-300 font-mono">135 deg</code> from Fresh Mint (#10B981) to Deep Emerald (#059669).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: GUIDELINES */}
            {activeTab === 'guidelines' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                    Official Brand Integrity Rules
                  </h3>
                  <p className="text-gray-500 text-xs mt-0.5">
                    Maintain visual consistency across all university digital assets, admit cards, and portal interfaces.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* DO RULES */}
                  <div className="p-5 bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl space-y-3">
                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-xs uppercase tracking-wider">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Do's (Approved Usage)
                    </div>
                    <ul className="space-y-2 text-[11px] text-gray-700 dark:text-gray-300 list-disc list-inside font-medium">
                      <li>Use official SVG assets provided in this brand center.</li>
                      <li>Maintain minimum clear space equal to the height of the letter 'M' around the logo.</li>
                      <li>Pair with dark navy backgrounds (#0F172A) for high-impact AI dashboard displays.</li>
                      <li>Use the monochrome variant when printing black & white admit cards or seating plans.</li>
                    </ul>
                  </div>

                  {/* DON'T RULES */}
                  <div className="p-5 bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 rounded-2xl space-y-3">
                    <div className="flex items-center gap-2 text-rose-700 dark:text-rose-300 font-bold text-xs uppercase tracking-wider">
                      <X className="w-4 h-4 text-rose-600" /> Don'ts (Prohibited Usage)
                    </div>
                    <ul className="space-y-2 text-[11px] text-gray-700 dark:text-gray-300 list-disc list-inside font-medium">
                      <li>Do not alter the angle or remove the internal circuit trace line from the symbol.</li>
                      <li>Do not place dark logo versions on low-contrast dark gray backgrounds.</li>
                      <li>Do not apply drop shadows with blur radiuses exceeding 16px.</li>
                      <li>Do not replace the "X" gradient with unapproved primary colors.</li>
                    </ul>
                  </div>

                </div>
              </div>
            )}

          </div>

          {/* Footer Actions */}
          <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2 text-[11px] text-gray-500 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>MenteX Enterprise Brand System Guidelines Sealed & Verified</span>
            </div>
            <button
              onClick={onClose}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-md transition-all cursor-pointer"
            >
              Close Brand Center
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
