import React, { useState } from 'react';
import { AsharItem } from '../types';
import { Feather, HeartHandshake, Copy, Check, Sparkles } from 'lucide-react';

interface AsharAndDuaCardProps {
  ashar?: AsharItem[];
  duaKhatima: string;
  urduFontSize?: number;
}

export const AsharAndDuaCard: React.FC<AsharAndDuaCardProps> = ({
  ashar,
  duaKhatima,
  urduFontSize = 17,
}) => {
  const [copiedDua, setCopiedDua] = useState(false);
  const [copiedAshar, setCopiedAshar] = useState(false);

  const handleCopyDua = () => {
    navigator.clipboard.writeText(`[دعائے اختتام و درودِ پاک]\n${duaKhatima}`);
    setCopiedDua(true);
    setTimeout(() => setCopiedDua(false), 2000);
  };

  const handleCopyAshar = () => {
    if (!ashar) return;
    const text = ashar.map(a => `${a.sher}\n(${a.poet || 'کلامِ اسلاف'})`).join('\n\n');
    navigator.clipboard.writeText(text);
    setCopiedAshar(true);
    setTimeout(() => setCopiedAshar(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Suitable Ashar */}
      {ashar && ashar.length > 0 && (
        <div id="ashar-card" className="bg-stone-50 rounded-2xl border border-stone-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-stone-200/80 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-amber-100 text-amber-800">
                <Feather className="w-4 h-4" />
              </span>
              <h3 className="text-base font-bold urdu-text text-stone-800">
                مناسب اشعار برائے بیان
              </h3>
            </div>
            <button
              onClick={handleCopyAshar}
              className="p-1 px-2.5 rounded-lg bg-white hover:bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200 transition-colors flex items-center gap-1"
            >
              {copiedAshar ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              <span>{copiedAshar ? 'کاپی شد' : 'اشعار کاپی'}</span>
            </button>
          </div>

          <div className="space-y-3">
            {ashar.map((item, i) => (
              <div key={i} className="bg-white p-3.5 rounded-xl border border-stone-200/80 text-center space-y-1.5">
                <p className="urdu-text text-stone-900 font-bold leading-loose whitespace-pre-line text-sm md:text-base">
                  {item.sher}
                </p>
                {item.poet && (
                  <span className="inline-block text-xs font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/60">
                    — {item.poet}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Closing Dua */}
      <div id="dua-card" className="bg-gradient-to-br from-emerald-50 to-teal-50/50 rounded-2xl border border-emerald-200 p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between border-b border-emerald-200 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-700 text-white shadow-xs">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </span>
            <h3 className="text-base font-bold urdu-text text-emerald-950">
              دعائے اختتام مع درود شریف
            </h3>
          </div>
          <button
            onClick={handleCopyDua}
            className="p-1 px-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-medium transition-colors flex items-center gap-1 shadow-xs"
          >
            {copiedDua ? <Check className="w-3 h-3 text-amber-300" /> : <Copy className="w-3 h-3" />}
            <span>{copiedDua ? 'کاپی شد' : 'دعا کاپی کریں'}</span>
          </button>
        </div>

        <div className="bg-white/90 p-4 rounded-xl border border-emerald-100 shadow-inner">
          <p
            className="quran-text text-emerald-950 text-right leading-loose font-bold"
            style={{ fontSize: `${urduFontSize + 2}px` }}
            dir="rtl"
          >
            {duaKhatima}
          </p>
        </div>
      </div>
    </div>
  );
};
