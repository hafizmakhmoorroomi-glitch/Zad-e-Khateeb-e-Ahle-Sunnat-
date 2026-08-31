import React, { useState } from 'react';
import { Search, Sparkles, Wand2, BookOpenCheck, Loader2 } from 'lucide-react';

interface TopicSearchBarProps {
  onSearchOrGenerate: (topicQuery: string) => void;
  isLoading: boolean;
}

const POPULAR_IDEAS = [
  'عظمتِ صحابہ و اہلِ بیت',
  'شبِ برات کے فضائل',
  'توبہ و استغفار کی حقیقت',
  'اصلاحِ نفس اور تزکیہ',
  'حیاتِ انبیاء علیہم السلام',
  'شفاعتِ مصطفیٰ ﷺ',
  'نمازِ باجماعت کی اہمیت'
];

export const TopicSearchBar: React.FC<TopicSearchBarProps> = ({
  onSearchOrGenerate,
  isLoading,
}) => {
  const [inputVal, setInputVal] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onSearchOrGenerate(inputVal.trim());
    }
  };

  return (
    <div id="topic-search-section" className="w-full bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-emerald-800/50">
      {/* Subtle Islamic geometric pattern background overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/80 border border-emerald-600/40 text-emerald-200 text-xs font-medium">
          <BookOpenCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>زاد الخطیب — مستند قرآنی آیات و احادیث برائے خطبات و دروس</span>
        </div>

        <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-white urdu-text leading-tight">
          خطبہ یا تقریر کے لیے کوئی بھی موضوع درج کریں
        </h1>

        <p className="text-emerald-100/90 text-sm md:text-base urdu-naskh-text max-w-2xl mx-auto">
          قرآنی آیات مع مکمل اعراب و ترجمہ کنز الایمان، صحیح احادیثِ مبارکہ مع حوالہ کتب، اور فیضانِ تصوف و نسبتِ سیفیہ
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="pt-2">
          <div className="relative flex flex-col sm:flex-row items-stretch gap-2 bg-stone-900/80 backdrop-blur-md p-2 rounded-2xl border border-emerald-700/60 shadow-2xl">
            <div className="relative flex-1 flex items-center">
              <Search className="w-5 h-5 text-emerald-400 absolute right-3.5 pointer-events-none" />
              <input
                id="topic-search-input"
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="مثلاً: والدین کے حقوق، میلاد النبی ﷺ، ذکرِ الٰہی، شفاعتِ کبریٰ، صدقہ و خیرات..."
                className="w-full bg-transparent text-white placeholder-stone-400 pr-11 pl-4 py-3 text-base md:text-lg focus:outline-none urdu-naskh-text"
                disabled={isLoading}
              />
            </div>

            <button
              id="generate-topic-btn"
              type="submit"
              disabled={isLoading || !inputVal.trim()}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold rounded-xl transition-all shadow-md hover:shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base whitespace-nowrap"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-stone-950" />
                  <span>مواد تیار ہو رہا ہے...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5 text-stone-950" />
                  <span className="font-bold">مواد حاصل کریں (AI)</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Suggested Quick Topics */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1 text-xs">
          <span className="text-emerald-300 font-semibold flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            مشہور موضوعات:
          </span>
          {POPULAR_IDEAS.map((topic, i) => (
            <button
              key={i}
              id={`pop-idea-${i}`}
              type="button"
              disabled={isLoading}
              onClick={() => {
                setInputVal(topic);
                onSearchOrGenerate(topic);
              }}
              className="px-2.5 py-1 rounded-lg bg-emerald-950/70 hover:bg-emerald-800/90 text-emerald-200 hover:text-white border border-emerald-700/40 transition-colors urdu-naskh-text text-xs"
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
