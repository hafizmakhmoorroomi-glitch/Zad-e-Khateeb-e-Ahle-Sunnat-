import React, { useState } from 'react';
import { ListOrdered, CheckCircle2, Copy, Check } from 'lucide-react';

interface KhutbahOutlineCardProps {
  outline: string[];
}

export const KhutbahOutlineCard: React.FC<KhutbahOutlineCardProps> = ({ outline }) => {
  const [copied, setCopied] = useState(false);

  if (!outline || outline.length === 0) return null;

  const handleCopy = () => {
    const text = `[خاکہ خطبہ و ترتیبی نکات]\n` + outline.map((point, i) => `${i + 1}. ${point}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="khutbah-outline-card" className="bg-white rounded-2xl border border-stone-200 p-5 md:p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800">
            <ListOrdered className="w-4 h-4" />
          </span>
          <h3 className="text-base md:text-lg font-bold urdu-text text-stone-800">
            خاکہ خطبہ و ترتیبی نکاتِ تقریر
          </h3>
        </div>

        <button
          id="copy-outline-btn"
          onClick={handleCopy}
          className="p-1.5 px-3 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium transition-colors flex items-center gap-1.5"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-stone-500" />}
          <span className="text-xs">{copied ? 'کاپی شد' : 'نکات کاپی کریں'}</span>
        </button>
      </div>

      <div className="space-y-2.5">
        {outline.map((point, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 p-3 rounded-xl bg-stone-50/80 hover:bg-emerald-50/40 border border-stone-100 transition-colors"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-700 text-white text-xs font-bold font-mono shrink-0 mt-0.5 shadow-xs">
              {idx + 1}
            </span>
            <p className="urdu-naskh-text text-stone-800 text-sm md:text-base font-medium leading-relaxed">
              {point}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
