import React, { useState } from 'react';
import { HadithItem } from '../types';
import { Scroll, Copy, Check, Volume2, ShieldCheck, Share2, Award } from 'lucide-react';

interface HadithCardProps {
  hadith: HadithItem;
  index: number;
  arabicFontSize?: number;
  urduFontSize?: number;
}

export const HadithCard: React.FC<HadithCardProps> = ({
  hadith,
  index,
  arabicFontSize = 22,
  urduFontSize = 17,
}) => {
  const [copiedType, setCopiedType] = useState<'arabic' | 'all' | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleCopy = (type: 'arabic' | 'all') => {
    let textToCopy = '';
    if (type === 'arabic') {
      textToCopy = hadith.arabicText;
    } else {
      textToCopy = `«${hadith.arabicText}»\n${hadith.narrator ? `راوی: ${hadith.narrator}\n` : ''}حوالہ: [${hadith.bookReference}] (${hadith.authenticityStatus || 'مستند'})\nترجمہ:\n${hadith.urduTranslation}${hadith.darsNukat ? `\n\nنکتہ بیان: ${hadith.darsNukat}` : ''}`;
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

      const utterance = new SpeechSynthesisUtterance(hadith.arabicText);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.85;
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);

      setIsPlayingAudio(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div
      id={`hadith-card-${hadith.id || index}`}
      className="bg-white rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden relative"
    >
      {/* Top Header bar with Hadith reference and status badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-amber-50/60 border-b border-amber-100/80">
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-amber-700 text-white text-xs font-bold font-mono shadow-sm">
            {index + 1}
          </span>
          <div className="flex items-center gap-1.5 bg-amber-100/90 px-3 py-1 rounded-lg text-amber-950 font-semibold text-xs md:text-sm">
            <Scroll className="w-3.5 h-3.5 text-amber-800" />
            <span className="urdu-naskh-text font-bold">{hadith.bookReference}</span>
          </div>
          {hadith.authenticityStatus && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300/60">
              <ShieldCheck className="w-3 h-3 text-emerald-700" />
              <span>{hadith.authenticityStatus}</span>
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            id={`btn-play-hadith-${index}`}
            onClick={handleSpeakArabic}
            title="عربی تلفظ سنیں"
            className={`p-2 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1 ${
              isPlayingAudio
                ? 'bg-amber-200 text-amber-900 border-amber-400 animate-pulse'
                : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5 text-amber-800" />
            <span className="hidden sm:inline text-xs">تلفظ</span>
          </button>

          <button
            id={`btn-copy-hadith-arabic-${index}`}
            onClick={() => handleCopy('arabic')}
            title="صرف عربی متن مع اعراب کاپی کریں"
            className="p-2 rounded-lg text-xs font-medium bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 transition-colors flex items-center gap-1"
          >
            {copiedType === 'arabic' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 text-xs">کاپی شد</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-stone-500" />
                <span className="hidden sm:inline text-xs">عربی متن</span>
              </>
            )}
          </button>

          <button
            id={`btn-copy-hadith-all-${index}`}
            onClick={() => handleCopy('all')}
            title="مکمل حدیث مع حوالہ و ترجمہ کاپی کریں"
            className="p-2 rounded-lg text-xs font-medium bg-amber-700 hover:bg-amber-800 text-white transition-colors flex items-center gap-1 shadow-sm"
          >
            {copiedType === 'all' ? (
              <>
                <Check className="w-3.5 h-3.5 text-amber-200" />
                <span className="text-xs">کاپی ہو گئی</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-amber-100" />
                <span className="text-xs">مکمل کاپی</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 md:p-6 space-y-4">
        {/* Narrator if available */}
        {hadith.narrator && (
          <div className="flex items-center gap-1.5 text-xs md:text-sm font-semibold text-emerald-800 bg-emerald-50/50 px-3 py-1.5 rounded-lg border border-emerald-100/60">
            <Award className="w-3.5 h-3.5 text-emerald-700" />
            <span>راویِ حدیث:</span>
            <span className="font-bold">{hadith.narrator}</span>
          </div>
        )}

        {/* Arabic Text with full Harakat */}
        <div className="bg-stone-50/80 p-4 md:p-5 rounded-xl border border-stone-100">
          <p
            className="quran-text text-stone-900 text-right leading-loose font-bold"
            style={{ fontSize: `${arabicFontSize}px`, lineHeight: 2.3 }}
            dir="rtl"
          >
            <span className="text-amber-800 ml-1 select-none font-serif">«</span>
            {hadith.arabicText}
            <span className="text-amber-800 mr-1 select-none font-serif">»</span>
          </p>
        </div>

        {/* Urdu Translation */}
        <div className="space-y-1 pt-1">
          <div className="flex items-center gap-1 text-xs font-bold text-stone-700">
            <span>اردو مفہوم و ترجمہ:</span>
          </div>
          <p
            className="urdu-text text-stone-800 text-right leading-relaxed font-medium bg-stone-50/60 p-3.5 rounded-xl border border-stone-200/60"
            style={{ fontSize: `${urduFontSize}px` }}
            dir="rtl"
          >
            {hadith.urduTranslation}
          </p>
        </div>

        {/* Preaching Tip / Dars Nukat */}
        {hadith.darsNukat && (
          <div className="bg-amber-50/60 p-3 rounded-xl border-r-4 border-r-amber-600 border-amber-200 text-stone-800 text-xs md:text-sm urdu-naskh-text flex items-start gap-2">
            <span className="font-bold text-amber-900 whitespace-nowrap pt-0.5">خطیب کے لیے نکتہ بیان:</span>
            <span className="leading-relaxed">{hadith.darsNukat}</span>
          </div>
        )}
      </div>
    </div>
  );
};
