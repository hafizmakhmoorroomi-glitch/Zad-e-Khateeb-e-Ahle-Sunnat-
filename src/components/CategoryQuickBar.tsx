import React, { useState } from 'react';
import { CATEGORIES } from '../data/categories';
import {
  HeartHandshake,
  CalendarDays,
  Flame,
  Scale,
  Sparkles,
  MoonStar,
  ChevronLeft,
  ChevronRight,
  BookOpen
} from 'lucide-react';

interface CategoryQuickBarProps {
  activeCategory: string | null;
  activeTopic: string;
  onSelectCategory: (categoryName: string) => void;
  onSelectTopic: (topicName: string, categoryName: string) => void;
  isLoading: boolean;
}

const ICONS_MAP: Record<string, React.ReactNode> = {
  HeartHandshake: <HeartHandshake className="w-4 h-4" />,
  CalendarDays: <CalendarDays className="w-4 h-4" />,
  Flame: <Flame className="w-4 h-4" />,
  Scale: <Scale className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  MoonStar: <MoonStar className="w-4 h-4" />
};

export const CategoryQuickBar: React.FC<CategoryQuickBarProps> = ({
  activeCategory,
  activeTopic,
  onSelectCategory,
  onSelectTopic,
  isLoading
}) => {
  const [selectedCatId, setSelectedCatId] = useState<string>(
    activeCategory || CATEGORIES[0].name
  );

  const currentCategory = CATEGORIES.find(c => c.name === selectedCatId) || CATEGORIES[0];

  return (
    <div id="category-quick-bar" className="w-full bg-white/95 backdrop-blur-md border border-stone-200/80 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3 border-b border-stone-100 pb-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
          <h2 className="text-stone-800 font-bold text-base md:text-lg urdu-text">
            📋 فوری موضوعات برائے خطباء (فہرستِ ابواب)
          </h2>
        </div>
        <span className="text-xs text-stone-500 hidden sm:inline-block">
          کسی بھی موضوع پر کلک کریں اور مستند مواد فوری حاصل کریں
        </span>
      </div>

      {/* Main Categories Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCatId === cat.name;
          return (
            <button
              key={cat.id}
              id={`cat-btn-${cat.id}`}
              onClick={() => {
                setSelectedCatId(cat.name);
                onSelectCategory(cat.name);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 border ${
                isSelected
                  ? 'bg-emerald-800 text-white border-emerald-900 shadow-md shadow-emerald-900/10 ring-2 ring-emerald-500/20'
                  : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200/80 hover:border-emerald-300'
              }`}
            >
              <span className={isSelected ? 'text-amber-300' : 'text-emerald-700'}>
                {ICONS_MAP[cat.iconName] || <BookOpen className="w-4 h-4" />}
              </span>
              <span className="urdu-naskh-text font-medium">{cat.name}</span>
              <span className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                isSelected ? 'bg-emerald-900/60 text-emerald-100' : 'bg-stone-200/70 text-stone-600'
              }`}>
                {cat.topics.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sub-Topics Pills for Selected Category */}
      <div className="mt-3 pt-3 border-t border-stone-100/80 bg-stone-50/60 rounded-xl p-3">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-semibold text-stone-500 flex items-center gap-1.5">
            <span className="text-emerald-700 font-bold">بخش:</span> {currentCategory.name} — {currentCategory.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {currentCategory.topics.map((topicName, idx) => {
            const isCurrentActive = activeTopic.includes(topicName) || topicName.includes(activeTopic);
            return (
              <button
                key={idx}
                id={`topic-quick-pill-${idx}`}
                disabled={isLoading}
                onClick={() => onSelectTopic(topicName, currentCategory.name)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-150 border disabled:opacity-50 ${
                  isCurrentActive
                    ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm font-semibold'
                    : 'bg-white hover:bg-emerald-50 text-stone-800 border-stone-200 hover:border-emerald-400 hover:text-emerald-900'
                }`}
              >
                <span className="text-xs text-amber-500 font-bold">✦</span>
                <span className="urdu-naskh-text">{topicName}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
