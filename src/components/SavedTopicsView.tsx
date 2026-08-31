import React from 'react';
import { KhutbahTopic } from '../types';
import { Bookmark, BookOpen, Trash2, ArrowRight, Sparkles } from 'lucide-react';

interface SavedTopicsViewProps {
  savedTopics: KhutbahTopic[];
  onSelectTopic: (topic: KhutbahTopic) => void;
  onDeleteSaved: (id: string) => void;
}

export const SavedTopicsView: React.FC<SavedTopicsViewProps> = ({
  savedTopics,
  onSelectTopic,
  onDeleteSaved,
}) => {
  if (savedTopics.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center max-w-xl mx-auto space-y-4 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
          <Bookmark className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold urdu-text text-stone-800">
          کوئی محفوظ بیان موجود نہیں
        </h3>
        <p className="text-stone-500 text-sm urdu-naskh-text">
          آپ کسی بھی موضوع کو دیکھتے ہوئے &quot;محفوظ کریں&quot; کے بٹن پر کلک کر کے اپنے پسندیدہ خطبات کی فہرست تیار کر سکتے ہیں۔
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between border-b border-stone-200 pb-3">
        <div className="flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-emerald-700" />
          <h2 className="text-xl font-bold urdu-text text-stone-900">
            آپ کے محفوظ شدہ خطبات ({savedTopics.length})
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {savedTopics.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-stone-200 hover:border-emerald-500/60 p-5 shadow-xs hover:shadow-md transition-all duration-200 space-y-3 relative group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-200/60">
                  {item.category}
                </span>
                {item.createdAt && (
                  <span className="text-[11px] text-stone-400 font-mono">
                    {new Date(item.createdAt).toLocaleDateString('ur-PK')}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold urdu-text text-stone-900 leading-snug">
                {item.topicUrdu}
              </h3>
              <p className="text-xs text-emerald-700 font-bold quran-text truncate">
                {item.arabicTitle}
              </p>

              <div className="flex items-center gap-3 text-xs text-stone-500 pt-1">
                <span>📖 {item.quranicVerses.length} آیات</span>
                <span>📜 {item.ahadith.length} احادیث</span>
                {item.saifiTasawwufInsight?.included && <span>🔥 نسبتِ سیفیہ</span>}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-stone-100 mt-2">
              <button
                onClick={() => onSelectTopic(item)}
                className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
              >
                <span>مطالعہ و خطابت</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onDeleteSaved(item.id)}
                className="text-stone-400 hover:text-red-600 p-1 transition-colors"
                title="محفوظ فہرست سے ہٹائیں"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
