import React, { useState, useEffect } from 'react';
import { KhutbahTopic, ViewMode } from './types';
import { DEFAULT_TOPICS } from './data/defaultTopics';
import { Navbar } from './components/Navbar';
import { CategoryQuickBar } from './components/CategoryQuickBar';
import { TopicSearchBar } from './components/TopicSearchBar';
import { QuranVerseCard } from './components/QuranVerseCard';
import { HadithCard } from './components/HadithCard';
import { SaifiTasawwufCard } from './components/SaifiTasawwufCard';
import { KhutbahOutlineCard } from './components/KhutbahOutlineCard';
import { AsharAndDuaCard } from './components/AsharAndDuaCard';
import { RostrumPresentationMode } from './components/RostrumPresentationMode';
import { KhutbahNotesEditor } from './components/KhutbahNotesEditor';
import { SavedTopicsView } from './components/SavedTopicsView';
import { ExportModal } from './components/ExportModal';
import { PrintableKhutbah } from './components/PrintableKhutbah';
import {
  BookOpen,
  Scroll,
  Sparkles,
  Bookmark,
  Check,
  Presentation,
  Share2,
  RefreshCw,
  AlertCircle,
  Wand2,
  CheckCircle2
} from 'lucide-react';

export default function App() {
  // Active topic data
  const [currentTopic, setCurrentTopic] = useState<KhutbahTopic>(DEFAULT_TOPICS[0]);
  const [activeCategory, setActiveCategory] = useState<string>(DEFAULT_TOPICS[0].category);
  const [viewMode, setViewMode] = useState<ViewMode>('study');

  // Loading and Error states
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Typography settings
  const [arabicFontSize, setArabicFontSize] = useState<number>(24);
  const [urduFontSize, setUrduFontSize] = useState<number>(17);

  // Modals & Overlays
  const [isRostrumOpen, setIsRostrumOpen] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);

  // Saved/Bookmarked Topics
  const [savedTopics, setSavedTopics] = useState<KhutbahTopic[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load saved topics from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('khatib_saved_topics');
      if (saved) {
        setSavedTopics(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Toggle Bookmark / Save
  const handleToggleSave = () => {
    const exists = savedTopics.some(t => t.id === currentTopic.id || t.topicUrdu === currentTopic.topicUrdu);
    let updated: KhutbahTopic[];
    if (exists) {
      updated = savedTopics.filter(t => t.id !== currentTopic.id && t.topicUrdu !== currentTopic.topicUrdu);
      showToast('خطبہ محفوظات سے ہٹا دیا گیا');
    } else {
      updated = [currentTopic, ...savedTopics];
      showToast('خطبہ کامیابی سے محفوظ کر لیا گیا!');
    }
    setSavedTopics(updated);
    localStorage.setItem('khatib_saved_topics', JSON.stringify(updated));
  };

  const isCurrentSaved = savedTopics.some(
    t => t.id === currentTopic.id || t.topicUrdu === currentTopic.topicUrdu
  );

  // Topic Selection from Quick Bar or Search
  const handleSelectQuickTopic = (topicName: string, categoryName: string) => {
    setActiveCategory(categoryName);
    setErrorMessage(null);

    // Check if we have pre-compiled data in DEFAULT_TOPICS
    const found = DEFAULT_TOPICS.find(
      t => t.topicUrdu.includes(topicName) || topicName.includes(t.topicUrdu) || t.id.includes(topicName)
    );

    if (found) {
      setCurrentTopic(found);
      setViewMode('study');
    } else {
      // If not in local dataset, generate with Gemini AI!
      handleGenerateWithAI(topicName, categoryName);
    }
  };

  // Generate with Gemini AI
  const handleGenerateWithAI = async (topicQuery: string, catName?: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const response = await fetch('/api/generate-khutbah', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicQuery,
          category: catName || activeCategory || 'عمومی',
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      let data: any = null;

      if (contentType.includes('application/json')) {
        data = await response.json();
      } else {
        await response.text();
        throw new Error(
          'سرور سے رابطہ نہ ہو سکا۔ اگر آپ Vercel استعمال کر رہے ہیں تو پروجیکٹ سیٹنگز میں GEMINI_API_KEY کا موجود ہونا یقینی بنائیں اور نیا کوڈ گٹ ہب پر پش کریں۔'
        );
      }

      if (!response.ok || data?.error) {
        throw new Error(data?.error || 'مواد کی تیاری میں دشواری پیش آئی۔');
      }

      setCurrentTopic(data);
      if (data.category) setActiveCategory(data.category);
      setViewMode('study');
      showToast(`«${data.topicUrdu}» کے لیے مستند مواد تیار ہو گیا ہے!`);
    } catch (err: any) {
      console.error('Generation error:', err);
      setErrorMessage(
        err.message || 'مواد کی تیاری کے دوران رابطہ نہ ہو سکا۔ براہ کرم دوبارہ کوشش فرمائیں۔'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col selection:bg-emerald-200 selection:text-emerald-900">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-stone-900/95 text-white px-4 py-3 rounded-2xl shadow-2xl border border-stone-700 flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="urdu-naskh-text text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Main Navigation Bar */}
      <Navbar
        currentView={viewMode}
        onViewChange={setViewMode}
        onOpenRostrum={() => setIsRostrumOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        onPrint={handlePrint}
        arabicFontSize={arabicFontSize}
        setArabicFontSize={setArabicFontSize}
        urduFontSize={urduFontSize}
        setUrduFontSize={setUrduFontSize}
        savedCount={savedTopics.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Top Search Hero */}
        <TopicSearchBar
          onSearchOrGenerate={(query) => handleGenerateWithAI(query)}
          isLoading={isLoading}
        />

        {/* Quick Categories Bar */}
        <CategoryQuickBar
          activeCategory={activeCategory}
          activeTopic={currentTopic.topicUrdu}
          onSelectCategory={(cat) => setActiveCategory(cat)}
          onSelectTopic={handleSelectQuickTopic}
          isLoading={isLoading}
        />

        {/* Error Alert if any */}
        {errorMessage && (
          <div className="bg-red-50 border border-red-200 p-4 rounded-2xl flex items-center justify-between text-red-800 text-sm">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              <span className="urdu-naskh-text font-medium">{errorMessage}</span>
            </div>
            <button
              onClick={() => handleGenerateWithAI(currentTopic.topicUrdu, currentTopic.category)}
              className="px-3 py-1 bg-red-100 hover:bg-red-200 text-red-900 rounded-lg text-xs font-bold transition-colors"
            >
              دوبارہ کوشش کریں
            </button>
          </div>
        )}

        {/* VIEW 1: Main Study & Reading View */}
        {viewMode === 'study' && (
          <div className="space-y-6">
            {/* Active Topic Header Banner */}
            <div className="bg-white rounded-3xl border border-stone-200/90 p-6 md:p-8 shadow-sm relative overflow-hidden space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold urdu-naskh-text">
                    باب: {currentTopic.category}
                  </span>
                  {currentTopic.isCustom && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-700" />
                      <span>AI تخلیق شدہ</span>
                    </span>
                  )}
                </div>

                {/* Header Action Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    id="btn-bookmark-topic"
                    onClick={handleToggleSave}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                      isCurrentSaved
                        ? 'bg-emerald-700 text-white border-emerald-800 shadow-xs'
                        : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span className="urdu-naskh-text">
                      {isCurrentSaved ? 'محفوظ شدہ' : 'محفوظ کریں'}
                    </span>
                  </button>

                  <button
                    id="btn-open-rostrum-top"
                    onClick={() => setIsRostrumOpen(true)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold transition-all shadow-sm"
                  >
                    <Presentation className="w-3.5 h-3.5 text-amber-300" />
                    <span className="urdu-naskh-text font-bold">حالتِ خطابت (فل اسکرین)</span>
                  </button>
                </div>
              </div>

              {/* Title & Arabic Heading */}
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-bold urdu-text text-stone-900 leading-snug">
                  {currentTopic.topicUrdu}
                </h2>
                <p className="quran-text text-lg md:text-xl font-bold text-emerald-800">
                  {currentTopic.arabicTitle}
                </p>
              </div>

              {/* Summary / Introduction */}
              <div className="bg-amber-50/40 p-4 md:p-5 rounded-2xl border border-amber-100 text-stone-800 urdu-text leading-relaxed font-medium">
                <p style={{ fontSize: `${urduFontSize}px` }}>{currentTopic.summary}</p>
              </div>
            </div>

            {/* SECTION 1: Quranic Verses (3-5 verses) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-xl bg-emerald-700 text-white shadow-xs">
                    <BookOpen className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold urdu-text text-stone-900">
                      آیاتِ قرآنیہ مع اعراب و ترجمہ کنز الایمان
                    </h3>
                    <p className="text-xs text-stone-500 urdu-naskh-text">
                      کل {currentTopic.quranicVerses.length} آیاتِ مبارکہ، مستند تفسیری نکات کے ساتھ
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {currentTopic.quranicVerses.map((verse, index) => (
                  <QuranVerseCard
                    key={verse.id || index}
                    verse={verse}
                    index={index}
                    arabicFontSize={arabicFontSize}
                    urduFontSize={urduFontSize}
                  />
                ))}
              </div>
            </div>

            {/* SECTION 2: Ahadith (3-5 authentic hadiths) */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-xl bg-amber-700 text-white shadow-xs">
                    <Scroll className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold urdu-text text-stone-900">
                      احادیثِ مبارکہ مع مکمل اعراب و حوالہ کتب
                    </h3>
                    <p className="text-xs text-stone-500 urdu-naskh-text">
                      صحیح بخاری، صحیح مسلم، سنن ترمذی و معتبر کتبِ احادیث سے ماخوذ
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {currentTopic.ahadith.map((hadith, index) => (
                  <HadithCard
                    key={hadith.id || index}
                    hadith={hadith}
                    index={index}
                    arabicFontSize={arabicFontSize - 2}
                    urduFontSize={urduFontSize}
                  />
                ))}
              </div>
            </div>

            {/* SECTION 3: Saifi / Sufi Spiritual Context */}
            {currentTopic.saifiTasawwufInsight && currentTopic.saifiTasawwufInsight.included && (
              <div className="pt-4">
                <SaifiTasawwufCard
                  insight={currentTopic.saifiTasawwufInsight}
                  urduFontSize={urduFontSize}
                />
              </div>
            )}

            {/* SECTION 4: Khutbah Outline */}
            <div className="pt-4">
              <KhutbahOutlineCard outline={currentTopic.khutbahOutline} />
            </div>

            {/* SECTION 5: Ashar and Closing Dua */}
            <div className="pt-4">
              <AsharAndDuaCard
                ashar={currentTopic.ashar}
                duaKhatima={currentTopic.duaKhatima}
                urduFontSize={urduFontSize}
              />
            </div>
          </div>
        )}

        {/* VIEW 2: Khatib Personal Notes View */}
        {viewMode === 'notes' && (
          <KhutbahNotesEditor
            topic={currentTopic}
            onPrintKhutbah={handlePrint}
          />
        )}

        {/* VIEW 3: Saved Topics View */}
        {viewMode === 'saved' && (
          <SavedTopicsView
            savedTopics={savedTopics}
            onSelectTopic={(t) => {
              setCurrentTopic(t);
              setViewMode('study');
            }}
            onDeleteSaved={(id) => {
              const updated = savedTopics.filter(t => t.id !== id);
              setSavedTopics(updated);
              localStorage.setItem('khatib_saved_topics', JSON.stringify(updated));
              showToast('خطبہ حذف کر دیا گیا');
            }}
          />
        )}
      </main>

      {/* Rostrum Fullscreen Presentation Mode Modal */}
      {isRostrumOpen && (
        <RostrumPresentationMode
          topic={currentTopic}
          onClose={() => setIsRostrumOpen(false)}
        />
      )}

      {/* Export / Share Dialog */}
      {isExportOpen && (
        <ExportModal
          topic={currentTopic}
          onClose={() => setIsExportOpen(false)}
          onPrint={handlePrint}
        />
      )}

      {/* Printable Document (hidden on screen, visible during print) */}
      <PrintableKhutbah topic={currentTopic} />

      {/* Footer */}
      <footer className="w-full bg-stone-900 text-stone-300 py-8 px-4 mt-12 border-t border-stone-800 no-print">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right text-xs">
          <div className="space-y-1">
            <p className="font-bold text-white text-sm urdu-text">
              زاد الخطیب — مستند قرآنی آیات و احادیث برائے خطبات و دروس
            </p>
            <p className="text-stone-400 urdu-naskh-text">
              اہلِ سنت و جماعت کے تحقیقی منہج، کنز الایمان اور نسبتِ سیفیہ کے فیضان پر مبنی
            </p>
          </div>
          <div className="text-stone-400 text-xs font-mono">
            <span>صَلَّى اللَّهُ عَلَيْهِ وَآلِهِ وَسَلَّمَ</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
