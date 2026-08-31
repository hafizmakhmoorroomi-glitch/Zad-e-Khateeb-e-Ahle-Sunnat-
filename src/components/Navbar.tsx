import React from 'react';
import { ViewMode } from '../types';
import {
  BookOpenCheck,
  Presentation,
  NotebookPen,
  Bookmark,
  Printer,
  Share2,
  Sparkles,
  AArrowUp,
  AArrowDown
} from 'lucide-react';

interface NavbarProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  onOpenRostrum: () => void;
  onOpenExport: () => void;
  onPrint: () => void;
  arabicFontSize: number;
  setArabicFontSize: React.Dispatch<React.SetStateAction<number>>;
  urduFontSize: number;
  setUrduFontSize: React.Dispatch<React.SetStateAction<number>>;
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onViewChange,
  onOpenRostrum,
  onOpenExport,
  onPrint,
  arabicFontSize,
  setArabicFontSize,
  urduFontSize,
  setUrduFontSize,
  savedCount,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onViewChange('study')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-800 to-emerald-950 flex items-center justify-center text-white shadow-md border border-emerald-700/50">
            <BookOpenCheck className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-lg md:text-xl font-bold urdu-text text-stone-900 leading-tight">
                زاد الخطیب
              </h1>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold hidden sm:inline-block">
                اہلِ سنت
              </span>
            </div>
            <p className="text-[11px] text-stone-500 urdu-naskh-text -mt-1 hidden sm:block">
              مستند آیات و احادیث برائے خطبات و دروس
            </p>
          </div>
        </div>

        {/* View Switchers */}
        <nav className="flex items-center gap-1 bg-stone-100/90 p-1 rounded-xl border border-stone-200/70">
          <button
            id="tab-study-view"
            onClick={() => onViewChange('study')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentView === 'study'
                ? 'bg-white text-emerald-900 shadow-xs border border-stone-200/80'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <BookOpenCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span className="urdu-naskh-text">مطالعہ</span>
          </button>

          <button
            id="tab-notes-view"
            onClick={() => onViewChange('notes')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentView === 'notes'
                ? 'bg-white text-emerald-900 shadow-xs border border-stone-200/80'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <NotebookPen className="w-3.5 h-3.5 text-amber-700" />
            <span className="urdu-naskh-text">ذاتی نوٹس</span>
          </button>

          <button
            id="tab-saved-view"
            onClick={() => onViewChange('saved')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentView === 'saved'
                ? 'bg-white text-emerald-900 shadow-xs border border-stone-200/80'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 text-teal-700" />
            <span className="urdu-naskh-text">محفوظات</span>
            {savedCount > 0 && (
              <span className="bg-emerald-700 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-mono">
                {savedCount}
              </span>
            )}
          </button>
        </nav>

        {/* Action Controls (Rostrum Mode, Font Size, Share, Print) */}
        <div className="flex items-center gap-1.5">
          {/* Quick Font Size Controls */}
          <div className="hidden lg:flex items-center gap-1 bg-stone-50 border border-stone-200 rounded-xl px-2 py-1 text-xs">
            <span className="text-[11px] text-stone-500 font-medium">فونٹ:</span>
            <button
              onClick={() => {
                setArabicFontSize(prev => Math.min(prev + 2, 38));
                setUrduFontSize(prev => Math.min(prev + 1, 24));
              }}
              className="p-1 text-stone-700 hover:text-emerald-700"
              title="فونٹ بڑا کریں"
            >
              <AArrowUp className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                setArabicFontSize(prev => Math.max(prev - 2, 20));
                setUrduFontSize(prev => Math.max(prev - 1, 14));
              }}
              className="p-1 text-stone-700 hover:text-emerald-700"
              title="فونٹ چھوٹا کریں"
            >
              <AArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Share / Export */}
          <button
            id="navbar-share-btn"
            onClick={onOpenExport}
            className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
            title="کاپی یا شیئر کریں"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Print */}
          <button
            id="navbar-print-btn"
            onClick={onPrint}
            className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors hidden sm:inline-flex"
            title="پرنٹ کریں"
          >
            <Printer className="w-4 h-4" />
          </button>

          {/* Fullscreen Rostrum Mode Trigger */}
          <button
            id="navbar-rostrum-btn"
            onClick={onOpenRostrum}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-900 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold text-xs shadow-sm hover:shadow-emerald-900/20 transition-all"
          >
            <Presentation className="w-3.5 h-3.5 text-amber-300" />
            <span className="urdu-naskh-text font-bold">حالتِ خطابت</span>
          </button>
        </div>
      </div>
    </header>
  );
};
