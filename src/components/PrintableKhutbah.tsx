import React from 'react';
import { KhutbahTopic } from '../types';

interface PrintableKhutbahProps {
  topic: KhutbahTopic;
}

export const PrintableKhutbah: React.FC<PrintableKhutbahProps> = ({ topic }) => {
  return (
    <div className="print-only hidden p-8 bg-white text-black font-serif leading-relaxed max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center border-b-2 border-black pb-6 space-y-3">
        <p className="text-xl font-bold tracking-widest">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <p className="text-sm font-serif">
          نَحْمَدُهُ وَنُصَلِّي عَلَىٰ رَسُولِهِ الْكَرِيمِ، أَمَّا بَعْدُ:
        </p>
        <h1 className="text-3xl font-bold urdu-text text-black mt-2">
          {topic.topicUrdu}
        </h1>
        <h2 className="text-2xl quran-text text-black font-bold">
          {topic.arabicTitle}
        </h2>
        <div className="flex justify-center gap-6 text-sm text-stone-700">
          <span>باب: {topic.category}</span>
          <span>زاد الخطیب — مستند مواد برائے تقاریر</span>
        </div>
      </div>

      {/* Summary */}
      <div className="p-4 bg-stone-100 rounded border border-stone-300">
        <h3 className="font-bold text-lg urdu-text mb-1">تمہید و خلاصۂ بیان:</h3>
        <p className="urdu-text text-base leading-relaxed">{topic.summary}</p>
      </div>

      {/* Quranic Verses */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold urdu-text border-b-2 border-black pb-1">
          آیاتِ قرآنیہ مع ترجمہ کنز الایمان
        </h3>
        {topic.quranicVerses.map((v, i) => (
          <div key={i} className="space-y-2 border-b border-stone-300 pb-4">
            <div className="flex justify-between text-sm font-bold text-stone-800">
              <span>آیت #{i + 1} — {v.surahName}</span>
              <span>آیت نمبر: {v.verseNumber}</span>
            </div>
            <p className="quran-text text-xl font-bold leading-loose text-right" dir="rtl">
              ﴿ {v.arabicText} ﴾
            </p>
            <p className="urdu-text text-base text-right leading-relaxed" dir="rtl">
              <strong>ترجمہ کنز الایمان:</strong> {v.urduTranslation}
            </p>
            {v.tafsirNukat && (
              <p className="text-sm text-stone-700 urdu-naskh-text text-right" dir="rtl">
                <strong>نکتہ تفسیری:</strong> {v.tafsirNukat}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Ahadith */}
      <div className="space-y-6 page-break-after">
        <h3 className="text-2xl font-bold urdu-text border-b-2 border-black pb-1">
          احادیثِ مبارکہ مع حوالہ کتب
        </h3>
        {topic.ahadith.map((h, i) => (
          <div key={i} className="space-y-2 border-b border-stone-300 pb-4">
            <div className="flex justify-between text-sm font-bold text-stone-800">
              <span>حدیث #{i + 1} — {h.bookReference}</span>
              {h.narrator && <span>راوی: {h.narrator}</span>}
            </div>
            <p className="quran-text text-xl font-bold leading-loose text-right" dir="rtl">
              « {h.arabicText} »
            </p>
            <p className="urdu-text text-base text-right leading-relaxed" dir="rtl">
              <strong>ترجمہ:</strong> {h.urduTranslation}
            </p>
            {h.darsNukat && (
              <p className="text-sm text-stone-700 urdu-naskh-text text-right" dir="rtl">
                <strong>نکتہ بیان:</strong> {h.darsNukat}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Saifi / Sufi Insight */}
      {topic.saifiTasawwufInsight?.included && (
        <div className="space-y-3 p-4 bg-stone-50 border border-stone-300 rounded">
          <h3 className="text-xl font-bold urdu-text">
            فیضانِ تصوف، تزکیۂ نفس و نسبتِ سیفیہ
          </h3>
          <p className="text-sm font-bold text-stone-800">
            {topic.saifiTasawwufInsight.title} — ({topic.saifiTasawwufInsight.referenceOrAkabir})
          </p>
          <p className="urdu-text text-base leading-relaxed text-right" dir="rtl">
            {topic.saifiTasawwufInsight.quoteOrPoint}
          </p>
          {topic.saifiTasawwufInsight.spiritualLesson && (
            <p className="text-sm text-stone-700 urdu-naskh-text text-right" dir="rtl">
              <strong>روحانی سبق:</strong> {topic.saifiTasawwufInsight.spiritualLesson}
            </p>
          )}
        </div>
      )}

      {/* Outline */}
      {topic.khutbahOutline && topic.khutbahOutline.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xl font-bold urdu-text border-b border-black pb-1">
            خاکہ خطبہ و ترتیبی نکات
          </h3>
          <ol className="list-decimal list-inside space-y-1.5 urdu-naskh-text text-base">
            {topic.khutbahOutline.map((pt, i) => (
              <li key={i} className="font-medium">{pt}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Closing Dua */}
      <div className="text-center p-6 border-t-2 border-black space-y-3">
        <h3 className="font-bold text-lg urdu-text">دعائے اختتام مع درود شریف</h3>
        <p className="quran-text text-xl font-bold leading-loose text-center" dir="rtl">
          {topic.duaKhatima}
        </p>
      </div>
    </div>
  );
};
