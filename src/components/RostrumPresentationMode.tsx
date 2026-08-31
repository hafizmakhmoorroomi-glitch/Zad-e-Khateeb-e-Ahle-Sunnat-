import React, { useState, useEffect, useRef } from 'react';
import { KhutbahTopic } from '../types';
import {
  X,
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  BookOpen,
  Scroll,
  Flame,
  ListOrdered,
  Sparkles,
  Sun,
  Moon,
  ChevronUp
} from 'lucide-react';

interface RostrumPresentationModeProps {
  topic: KhutbahTopic;
  onClose: () => void;
}

export const RostrumPresentationMode: React.FC<RostrumPresentationModeProps> = ({
  topic,
  onClose,
}) => {
  const [arabicFontSize, setArabicFontSize] = useState<number>(28);
  const [urduFontSize, setUrduFontSize] = useState<number>(20);
  const [isAutoScrolling, setIsAutoScrolling] = useState<boolean>(false);
  const [scrollSpeed, setScrollSpeed] = useState<number>(2); // 1 to 5
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Default dark/emerald for rostrum contrast
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollIntervalRef = useRef<any>(null);

  // Auto-scroll logic
  useEffect(() => {
    if (isAutoScrolling) {
      scrollIntervalRef.current = setInterval(() => {
        if (containerRef.current) {
          containerRef.current.scrollTop += scrollSpeed * 0.8;
        }
      }, 50);
    } else {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
      }
    }

    return () => {
      if (scrollIntervalRef.current) clearInterval(scrollIntervalRef.current);
    };
  }, [isAutoScrolling, scrollSpeed]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col transition-colors duration-300 ${
        isDarkMode ? 'bg-stone-950 text-stone-100' : 'bg-amber-50/90 text-stone-900'
      }`}
    >
      {/* Top Floating Control Bar */}
      <header
        className={`flex flex-wrap items-center justify-between gap-3 px-4 md:px-8 py-3 border-b backdrop-blur-md shadow-md no-print ${
          isDarkMode
            ? 'bg-stone-900/90 border-stone-800 text-stone-200'
            : 'bg-white/90 border-stone-200 text-stone-800'
        }`}
      >
        {/* Title & Close */}
        <div className="flex items-center gap-3">
          <button
            id="close-rostrum-btn"
            onClick={onClose}
            className="p-2 rounded-xl bg-red-600/20 hover:bg-red-600/40 text-red-400 border border-red-500/30 transition-colors flex items-center gap-1 text-xs font-bold"
          >
            <X className="w-4 h-4" />
            <span>بند کریں</span>
          </button>

          <div>
            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>حالتِ خطابت (پریزینٹیشن موڈ)</span>
            </div>
            <h1 className="text-base md:text-lg font-bold urdu-text truncate max-w-md">
              {topic.topicUrdu}
            </h1>
          </div>
        </div>

        {/* Navigation Quick Jumps */}
        <div className="hidden lg:flex items-center gap-1.5 bg-stone-800/40 p-1 rounded-xl border border-stone-700/50 text-xs">
          <button
            onClick={() => scrollToSection('rostrum-intro')}
            className="px-2.5 py-1 rounded-lg hover:bg-stone-700/60 transition-colors text-stone-300"
          >
            تمہید
          </button>
          <button
            onClick={() => scrollToSection('rostrum-quran')}
            className="px-2.5 py-1 rounded-lg hover:bg-stone-700/60 transition-colors text-emerald-300"
          >
            آیاتِ قرآنیہ ({topic.quranicVerses.length})
          </button>
          <button
            onClick={() => scrollToSection('rostrum-hadith')}
            className="px-2.5 py-1 rounded-lg hover:bg-stone-700/60 transition-colors text-amber-300"
          >
            احادیثِ مبارکہ ({topic.ahadith.length})
          </button>
          {topic.saifiTasawwufInsight?.included && (
            <button
              onClick={() => scrollToSection('rostrum-tasawwuf')}
              className="px-2.5 py-1 rounded-lg hover:bg-stone-700/60 transition-colors text-teal-300"
            >
              نسبتِ سیفیہ
            </button>
          )}
          <button
            onClick={() => scrollToSection('rostrum-outline')}
            className="px-2.5 py-1 rounded-lg hover:bg-stone-700/60 transition-colors text-stone-300"
          >
            نکات
          </button>
          <button
            onClick={() => scrollToSection('rostrum-dua')}
            className="px-2.5 py-1 rounded-lg hover:bg-stone-700/60 transition-colors text-emerald-300"
          >
            دعا
          </button>
        </div>

        {/* Rostrum Controls (Font Size, Auto-Scroll, Theme, Fullscreen) */}
        <div className="flex items-center gap-2">
          {/* Auto Scroll */}
          <div className="flex items-center gap-1 bg-stone-800/60 px-2 py-1 rounded-xl border border-stone-700/40 text-xs">
            <button
              onClick={() => setIsAutoScrolling(!isAutoScrolling)}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg font-bold transition-colors ${
                isAutoScrolling ? 'bg-amber-500 text-stone-950' : 'bg-stone-700 text-white'
              }`}
              title="خودکار اسکرول شروع یا بند کریں"
            >
              {isAutoScrolling ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isAutoScrolling ? 'روکیں' : 'اسکرول'}</span>
            </button>

            {isAutoScrolling && (
              <select
                value={scrollSpeed}
                onChange={(e) => setScrollSpeed(Number(e.target.value))}
                className="bg-stone-900 text-white text-xs rounded px-1.5 py-1 border border-stone-700 focus:outline-none"
              >
                <option value={1}>رفتار: 1x</option>
                <option value={2}>رفتار: 2x</option>
                <option value={3}>رفتار: 3x</option>
                <option value={5}>رفتار: 5x</option>
              </select>
            )}
          </div>

          {/* Font Controls */}
          <div className="flex items-center gap-1 bg-stone-800/60 px-2 py-1 rounded-xl border border-stone-700/40 text-xs text-stone-300">
            <span className="text-[11px] text-emerald-400 font-bold">عربی:</span>
            <button
              onClick={() => setArabicFontSize(prev => Math.min(prev + 2, 46))}
              className="p-1 hover:text-white"
              title="عربی فونٹ بڑا کریں"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-xs">{arabicFontSize}</span>
            <button
              onClick={() => setArabicFontSize(prev => Math.max(prev - 2, 20))}
              className="p-1 hover:text-white"
              title="عربی فونٹ چھوٹا کریں"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Dark / Light Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-xl bg-stone-800/60 hover:bg-stone-700 border border-stone-700/40 text-amber-300 transition-colors"
            title="تھیم تبدیل کریں"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-stone-800/60 hover:bg-stone-700 border border-stone-700/40 text-stone-200 transition-colors"
            title="فل اسکرین"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Reading Scroll Container */}
      <main
        ref={containerRef}
        className="flex-1 overflow-y-auto px-4 md:px-12 lg:px-24 py-8 space-y-10 max-w-5xl mx-auto w-full"
      >
        {/* Intro Section */}
        <section id="rostrum-intro" className="text-center space-y-3 border-b pb-8 border-stone-800">
          <p className="text-sm font-semibold text-amber-400 font-serif tracking-widest">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <h2 className="text-2xl md:text-4xl font-bold urdu-text text-amber-300 leading-tight">
            {topic.topicUrdu}
          </h2>
          <p className="quran-text text-lg md:text-2xl text-emerald-400 font-bold">
            {topic.arabicTitle}
          </p>
          <div
            className={`p-4 md:p-6 rounded-2xl border text-right font-medium urdu-text ${
              isDarkMode ? 'bg-stone-900/80 border-stone-800 text-stone-200' : 'bg-white border-stone-200 text-stone-800'
            }`}
            style={{ fontSize: `${urduFontSize}px` }}
          >
            {topic.summary}
          </div>
        </section>

        {/* Section: Quranic Verses */}
        <section id="rostrum-quran" className="space-y-6">
          <div className="flex items-center gap-3 border-r-4 border-r-emerald-500 pr-3">
            <BookOpen className="w-6 h-6 text-emerald-400" />
            <h3 className="text-xl md:text-2xl font-bold urdu-text text-emerald-400">
              آیاتِ قرآنیہ مع اعراب و ترجمہ کنز الایمان
            </h3>
          </div>

          <div className="space-y-6">
            {topic.quranicVerses.map((verse, i) => (
              <div
                key={verse.id || i}
                className={`p-6 rounded-2xl border transition-all ${
                  isDarkMode
                    ? 'bg-stone-900/90 border-emerald-900/50 shadow-lg'
                    : 'bg-white border-emerald-200 shadow-md'
                }`}
              >
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-emerald-800/30">
                  <span className="text-xs md:text-sm font-bold text-amber-400 urdu-naskh-text">
                    آیت مبارکہ #{i + 1} — {verse.surahName} (آیت: {verse.verseNumber})
                  </span>
                </div>

                {/* Arabic */}
                <p
                  className="quran-text text-right font-bold leading-loose text-white mb-4"
                  style={{ fontSize: `${arabicFontSize}px`, lineHeight: 2.3 }}
                  dir="rtl"
                >
                  <span className="text-emerald-400 font-serif ml-1">﴿</span>
                  {verse.arabicText}
                  <span className="text-emerald-400 font-serif mr-1">﴾</span>
                </p>

                {/* Urdu */}
                <div
                  className={`p-4 rounded-xl border urdu-text text-right ${
                    isDarkMode
                      ? 'bg-emerald-950/40 border-emerald-800/40 text-emerald-100'
                      : 'bg-amber-50/80 border-amber-200 text-stone-900'
                  }`}
                  style={{ fontSize: `${urduFontSize}px` }}
                  dir="rtl"
                >
                  <span className="text-xs text-amber-400 font-bold block mb-1">ترجمہ کنز الایمان:</span>
                  {verse.urduTranslation}
                </div>

                {verse.tafsirNukat && (
                  <p className="mt-3 text-xs md:text-sm text-stone-400 urdu-naskh-text text-right">
                    <span className="text-emerald-400 font-bold">نکتہ: </span>
                    {verse.tafsirNukat}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Section: Ahadith */}
        <section id="rostrum-hadith" className="space-y-6">
          <div className="flex items-center gap-3 border-r-4 border-r-amber-500 pr-3">
            <Scroll className="w-6 h-6 text-amber-400" />
            <h3 className="text-xl md:text-2xl font-bold urdu-text text-amber-400">
              احادیثِ مبارکہ مع حوالہ جات
            </h3>
          </div>

          <div className="space-y-6">
            {topic.ahadith.map((hadith, i) => (
              <div
                key={hadith.id || i}
                className={`p-6 rounded-2xl border transition-all ${
                  isDarkMode
                    ? 'bg-stone-900/90 border-amber-900/50 shadow-lg'
                    : 'bg-white border-amber-200 shadow-md'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-amber-800/30">
                  <span className="text-xs md:text-sm font-bold text-amber-300 urdu-naskh-text">
                    حدیثِ مبارک #{i + 1} — {hadith.bookReference}
                  </span>
                  {hadith.narrator && (
                    <span className="text-xs text-emerald-400 urdu-naskh-text">
                      راوی: {hadith.narrator}
                    </span>
                  )}
                </div>

                {/* Arabic */}
                <p
                  className="quran-text text-right font-bold leading-loose text-white mb-4"
                  style={{ fontSize: `${arabicFontSize - 2}px`, lineHeight: 2.3 }}
                  dir="rtl"
                >
                  <span className="text-amber-400 font-serif ml-1">«</span>
                  {hadith.arabicText}
                  <span className="text-amber-400 font-serif mr-1">»</span>
                </p>

                {/* Urdu */}
                <div
                  className={`p-4 rounded-xl border urdu-text text-right ${
                    isDarkMode
                      ? 'bg-stone-950/80 border-stone-800 text-stone-200'
                      : 'bg-stone-50 border-stone-200 text-stone-900'
                  }`}
                  style={{ fontSize: `${urduFontSize}px` }}
                  dir="rtl"
                >
                  <span className="text-xs text-amber-400 font-bold block mb-1">اردو ترجمہ:</span>
                  {hadith.urduTranslation}
                </div>

                {hadith.darsNukat && (
                  <p className="mt-3 text-xs md:text-sm text-stone-400 urdu-naskh-text text-right">
                    <span className="text-amber-400 font-bold">نکتہ بیان: </span>
                    {hadith.darsNukat}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Section: Saifi / Sufi Insight */}
        {topic.saifiTasawwufInsight?.included && (
          <section id="rostrum-tasawwuf" className="space-y-4">
            <div className="flex items-center gap-3 border-r-4 border-r-teal-500 pr-3">
              <Flame className="w-6 h-6 text-teal-400" />
              <h3 className="text-xl md:text-2xl font-bold urdu-text text-teal-400">
                فیضانِ تصوف و نسبتِ سیفیہ
              </h3>
            </div>

            <div className="bg-gradient-to-br from-emerald-950 to-teal-950 p-6 rounded-2xl border border-teal-800/60 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-amber-300 urdu-text">
                  {topic.saifiTasawwufInsight.title}
                </h4>
                <span className="text-xs text-teal-200 bg-teal-900/70 px-3 py-1 rounded-full border border-teal-700/50">
                  {topic.saifiTasawwufInsight.referenceOrAkabir}
                </span>
              </div>
              <p
                className="urdu-text text-white text-right leading-loose font-medium"
                style={{ fontSize: `${urduFontSize}px` }}
                dir="rtl"
              >
                {topic.saifiTasawwufInsight.quoteOrPoint}
              </p>
            </div>
          </section>
        )}

        {/* Section: Outline */}
        <section id="rostrum-outline" className="space-y-4">
          <div className="flex items-center gap-3 border-r-4 border-r-stone-500 pr-3">
            <ListOrdered className="w-6 h-6 text-stone-400" />
            <h3 className="text-xl md:text-2xl font-bold urdu-text text-stone-300">
              خاکہ خطبہ و ترتیبی نکات
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {topic.khutbahOutline.map((pt, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  isDarkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="urdu-naskh-text text-stone-200 text-sm md:text-base font-medium">
                  {pt}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Closing Dua */}
        <section id="rostrum-dua" className="text-center space-y-4 pt-6 border-t border-stone-800 pb-16">
          <Sparkles className="w-8 h-8 text-amber-400 mx-auto" />
          <h3 className="text-xl font-bold urdu-text text-amber-400">
            دعائے اختتام مع درود شریف
          </h3>
          <div className="bg-emerald-950/70 p-6 md:p-8 rounded-2xl border border-emerald-800/80 shadow-2xl">
            <p
              className="quran-text text-white leading-loose font-bold"
              style={{ fontSize: `${arabicFontSize - 2}px`, lineHeight: 2.4 }}
              dir="rtl"
            >
              {topic.duaKhatima}
            </p>
          </div>
        </section>
      </main>

      {/* Floating Scroll-to-Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 left-6 p-3 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white shadow-xl border border-emerald-500/40 transition-transform active:scale-95 no-print"
        title="اوپر جائیں"
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </div>
  );
};
