import React, { useState } from 'react';
import { QuranicVerse } from '../types';
import { BookOpen, Copy, Check, Volume2, Sparkles, Share2 } from 'lucide-react';

interface QuranVerseCardProps {
  verse: QuranicVerse;
  index: number;
  arabicFontSize?: number;
  urduFontSize?: number;
}

export const QuranVerseCard: React.FC<QuranVerseCardProps> = ({
  verse,
  index,
  arabicFontSize = 24,
  urduFontSize = 17,
}) => {
  const [copiedType, setCopiedType] = useState<'arabic' | 'all' | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleCopy = (type: 'arabic' | 'all') => {
    let textToCopy = '';
    if (type === 'arabic') {
      textToCopy = verse.arabicText;
    } else {
      textToCopy = `﴿${verse.arabicText}﴾\n[${verse.surahName}، آیت: ${verse.verseNumber}]\nترجمہ (کنز الایمان):\n${verse.urduTranslation}${verse.tafsirNukat ? `\n\nنکتہ تفسیری: ${verse.tafsirNukat}` : ''}`;
    }

    navigator.clipboard.writeText(textToCopy);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleSpeakArabic = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (isPlayingAudio) {
        setIsPlayingAudio(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(verse.arabicText);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.85; // slower for Tajweed clarity
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);

      setIsPlayingAudio(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div
      id={`quran-verse-card-${verse.id || index}`}
      className="bg-white rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden relative group"
    >
      {/* Top Header bar with verse badge and copy controls */}
      <div className="flex items-center justify-between px-5 py-3.5 bg-emerald-50/70 border-b border-emerald-100/80">
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-700 text-white text-xs font-bold font-mono shadow-sm">
            {index + 1}
          </span>
          <div className="flex items-center gap-1.5 bg-emerald-100/90 px-3 py-1 rounded-lg text-emerald-900 font-semibold text-xs md:text-sm">
            <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
            <span className="urdu-naskh-text font-bold">{verse.surahName}</span>
            <span className="text-emerald-600 font-mono">| آیت: {verse.verseNumber}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            id={`btn-play-verse-${index}`}
            onClick={handleSpeakArabic}
            title="عربی تلفظ سنیں"
            className={`p-2 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1 ${
              isPlayingAudio
                ? 'bg-amber-100 text-amber-900 border-amber-300 animate-pulse'
                : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
            <span className="hidden sm:inline text-xs">تلفظ</span>
          </button>

          <button
            id={`btn-copy-arabic-${index}`}
            onClick={() => handleCopy('arabic')}
            title="صرف عربی متن مع اعراب کاپی کریں"
            className="p-2 rounded-lg text-xs font-medium bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 transition-colors flex items-center gap-1"
          >
            {copiedType === 'arabic' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 text-xs">عربی کاپی شد</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-stone-500" />
                <span className="hidden sm:inline text-xs">عربی متن</span>
              </>
            )}
          </button>

          <button
            id={`btn-copy-all-${index}`}
            onClick={() => handleCopy('all')}
            title="مکمل آیت مع ترجمہ کنز الایمان کاپی کریں"
            className="p-2 rounded-lg text-xs font-medium bg-emerald-700 hover:bg-emerald-800 text-white transition-colors flex items-center gap-1 shadow-sm"
          >
            {copiedType === 'all' ? (
              <>
                <Check className="w-3.5 h-3.5 text-amber-300" />
                <span className="text-xs">کاپی ہو گئی</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-emerald-100" />
                <span className="text-xs">مکمل کاپی</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 md:p-6 space-y-4">
        {/* Arabic Text with full Harakat */}
        <div className="bg-stone-50/70 p-4 md:p-5 rounded-xl border border-stone-100">
          <p
            className="quran-text text-stone-900 text-right leading-loose font-bold"
            style={{ fontSize: `${arabicFontSize}px`, lineHeight: 2.3 }}
            dir="rtl"
          >
            <span className="text-emerald-800 ml-2 select-none font-serif">﴿</span>
            {verse.arabicText}
            <span className="text-emerald-800 mr-2 select-none font-serif">﴾</span>
          </p>
        </div>

        {/* Urdu Translation - Kanzul Iman */}
        <div className="space-y-1 pt-1">
          <div className="flex items-center gap-1 text-xs font-bold text-amber-800">
            <Sparkles className="w-3 h-3 text-amber-600" />
            <span>ترجمہ کنز الایمان (امام احمد رضا خان رحمۃ اللہ علیہ):</span>
          </div>
          <p
            className="urdu-text text-stone-800 text-right leading-relaxed font-medium bg-amber-50/30 p-3.5 rounded-xl border border-amber-100/60"
            style={{ fontSize: `${urduFontSize}px` }}
            dir="rtl"
          >
            {verse.urduTranslation}
          </p>
        </div>

        {/* Tafsir / Preaching Insight if available */}
        {verse.tafsirNukat && (
          <div className="bg-stone-50 p-3 rounded-xl border-r-4 border-r-emerald-600 border-stone-200 text-stone-700 text-xs md:text-sm urdu-naskh-text flex items-start gap-2">
            <span className="font-bold text-emerald-800 whitespace-nowrap pt-0.5">خطیب کے لیے نکتہ:</span>
            <span className="leading-relaxed">{verse.tafsirNukat}</span>
          </div>
        )}
      </div>
    </div>
  );
};
