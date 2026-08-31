import React, { useState } from 'react';
import { SaifiTasawwufInsight } from '../types';
import { Flame, Sparkles, HeartHandshake, Copy, Check, Quote } from 'lucide-react';

interface SaifiTasawwufCardProps {
  insight: SaifiTasawwufInsight;
  urduFontSize?: number;
}

export const SaifiTasawwufCard: React.FC<SaifiTasawwufCardProps> = ({
  insight,
  urduFontSize = 17,
}) => {
  const [copied, setCopied] = useState(false);

  if (!insight || !insight.included) return null;

  const handleCopy = () => {
    const text = `[فیضانِ تصوف و نسبتِ سیفیہ]\nعنوان: ${insight.title}\nحوالہ/اکابرین: ${insight.referenceOrAkabir}\nفرمانِ مبارک:\n${insight.quoteOrPoint}${insight.spiritualLesson ? `\n\nروحانی سبق: ${insight.spiritualLesson}` : ''}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="saifi-tasawwuf-card"
      className="bg-gradient-to-br from-emerald-900 via-teal-950 to-stone-900 text-white rounded-2xl p-6 md:p-7 shadow-lg border border-emerald-700/60 relative overflow-hidden"
    >
      {/* Background glow and subtle motif */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-700/60 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-emerald-800 text-amber-300 shadow-inner">
              <Flame className="w-5 h-5" />
            </span>
            <div>
              <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>فیضانِ تصوف، تزکیۂ نفس و نسبتِ سیفیہ</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold urdu-text text-white">
                {insight.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-800/80 border border-emerald-600/60 text-emerald-200 urdu-naskh-text font-medium">
              {insight.referenceOrAkabir}
            </span>
            <button
              id="copy-tasawwuf-btn"
              onClick={handleCopy}
              className="p-1.5 rounded-lg bg-emerald-800/90 hover:bg-emerald-700 text-white text-xs transition-colors border border-emerald-600/40 flex items-center gap-1"
              title="روحانی نکتہ کاپی کریں"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-amber-300" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline text-xs">{copied ? 'کاپی شد' : 'کاپی'}</span>
            </button>
          </div>
        </div>

        {/* Main Quote / Irshad */}
        <div className="bg-emerald-950/70 p-4 md:p-5 rounded-xl border border-emerald-700/40 relative">
          <Quote className="w-8 h-8 text-amber-400/20 absolute left-3 top-3 pointer-events-none" />
          <p
            className="urdu-text text-emerald-50 text-right leading-relaxed font-medium"
            style={{ fontSize: `${urduFontSize}px` }}
            dir="rtl"
          >
            {insight.quoteOrPoint}
          </p>
        </div>

        {/* Spiritual Lesson if provided */}
        {insight.spiritualLesson && (
          <div className="flex items-start gap-2.5 bg-stone-900/60 p-3 rounded-xl border border-emerald-800/40 text-emerald-200 text-xs md:text-sm urdu-naskh-text">
            <HeartHandshake className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-300">روحانی و باطنی سبق: </span>
              <span className="leading-relaxed">{insight.spiritualLesson}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
