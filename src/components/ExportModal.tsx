import React, { useState } from 'react';
import { KhutbahTopic } from '../types';
import { X, Copy, Check, MessageSquare, Printer, FileText, Share2 } from 'lucide-react';

interface ExportModalProps {
  topic: KhutbahTopic;
  onClose: () => void;
  onPrint: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ topic, onClose, onPrint }) => {
  const [copiedType, setCopiedType] = useState<'whatsapp' | 'plain' | null>(null);

  const getWhatsAppFormattedText = () => {
    let text = `🕌 *زاد الخطیب — مستند مواد برائے تقریر و خطبہ*\n`;
    text += `━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `📌 *موضوع:* ${topic.topicUrdu}\n`;
    text += `📖 *العنوان:* ${topic.arabicTitle}\n`;
    text += `🗂 *باب:* ${topic.category}\n\n`;
    text += `📝 *تمہید:* ${topic.summary}\n\n`;

    text += `✨ *[آیاتِ قرآنیہ مع اعراب و ترجمہ کنز الایمان]*\n`;
    topic.quranicVerses.forEach((v, i) => {
      text += `\n${i + 1}️⃣ ﴿${v.arabicText}﴾\n`;
      text += `📜 [${v.surahName}، آیت: ${v.verseNumber}]\n`;
      text += `🔹 *ترجمہ (کنز الایمان):* ${v.urduTranslation}\n`;
      if (v.tafsirNukat) text += `💡 *نکتہ:* ${v.tafsirNukat}\n`;
    });

    text += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `🌟 *[احادیثِ مبارکہ مع حوالہ کتب]*\n`;
    topic.ahadith.forEach((h, i) => {
      text += `\n${i + 1}️⃣ «${h.arabicText}»\n`;
      if (h.narrator) text += `👤 *راوی:* ${h.narrator}\n`;
      text += `📚 *حوالہ:* ${h.bookReference} (${h.authenticityStatus || 'مستند'})\n`;
      text += `🔹 *ترجمہ:* ${h.urduTranslation}\n`;
      if (h.darsNukat) text += `💡 *نکتہ بیان:* ${h.darsNukat}\n`;
    });

    if (topic.saifiTasawwufInsight?.included) {
      text += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
      text += `🔥 *[فیضانِ تصوف و نسبتِ سیفیہ]*\n`;
      text += `👑 *عنوان:* ${topic.saifiTasawwufInsight.title}\n`;
      text += `📜 *حوالہ/اکابر:* ${topic.saifiTasawwufInsight.referenceOrAkabir}\n`;
      text += `💬 *فرمان:* ${topic.saifiTasawwufInsight.quoteOrPoint}\n`;
    }

    if (topic.khutbahOutline && topic.khutbahOutline.length > 0) {
      text += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
      text += `📋 *[خاکہ خطبہ و ترتیبی نکات]*\n`;
      topic.khutbahOutline.forEach((pt, i) => {
        text += `${i + 1}. ${pt}\n`;
      });
    }

    text += `\n🤲 *[دعائے اختتام]*\n${topic.duaKhatima}\n`;
    text += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `📲 _زاد الخطیب ایپ سے تیار کردہ_`;

    return text;
  };

  const handleCopyWhatsApp = () => {
    const text = getWhatsAppFormattedText();
    navigator.clipboard.writeText(text);
    setCopiedType('whatsapp');
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleCopyPlain = () => {
    const text = getWhatsAppFormattedText().replace(/[*_#🔹💡📜📚👑💬]/g, '');
    navigator.clipboard.writeText(text);
    setCopiedType('plain');
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm">
      <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl max-w-xl w-full p-6 space-y-6 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
              <Share2 className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold urdu-text text-stone-900">
              خطبہ شیئر، کاپی یا پرنٹ کریں
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* WhatsApp Format */}
          <button
            id="btn-copy-whatsapp-format"
            onClick={handleCopyWhatsApp}
            className="flex flex-col items-center text-center p-5 rounded-2xl border border-emerald-200 bg-emerald-50/50 hover:bg-emerald-100/70 transition-all text-emerald-950 space-y-2 group"
          >
            <span className="p-3 rounded-full bg-emerald-600 text-white shadow-md group-hover:scale-110 transition-transform">
              {copiedType === 'whatsapp' ? <Check className="w-6 h-6 text-amber-300" /> : <MessageSquare className="w-6 h-6" />}
            </span>
            <span className="font-bold text-sm urdu-naskh-text">
              {copiedType === 'whatsapp' ? 'واٹس ایپ فارمیٹ کاپی ہو گیا!' : 'واٹس ایپ فارمیٹ میں کاپی'}
            </span>
            <span className="text-xs text-stone-500">
              ہیڈنگز، ایموجیز اور نمبرنگ کے ساتھ فارمیٹ شدہ
            </span>
          </button>

          {/* Print / PDF */}
          <button
            id="btn-print-action"
            onClick={() => {
              onClose();
              onPrint();
            }}
            className="flex flex-col items-center text-center p-5 rounded-2xl border border-amber-200 bg-amber-50/50 hover:bg-amber-100/70 transition-all text-amber-950 space-y-2 group"
          >
            <span className="p-3 rounded-full bg-amber-600 text-white shadow-md group-hover:scale-110 transition-transform">
              <Printer className="w-6 h-6" />
            </span>
            <span className="font-bold text-sm urdu-naskh-text">
              پرنٹ یا PDF محفوظ کریں
            </span>
            <span className="text-xs text-stone-500">
              خوبصورت پرنٹیبل صفحہ برائے مطالعہ منبر
            </span>
          </button>
        </div>

        {/* Plain Text option */}
        <div className="pt-2">
          <button
            onClick={handleCopyPlain}
            className="w-full py-3 px-4 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-bold transition-colors flex items-center justify-center gap-2"
          >
            {copiedType === 'plain' ? <Check className="w-4 h-4 text-emerald-600" /> : <FileText className="w-4 h-4" />}
            <span>{copiedType === 'plain' ? 'سادہ متن کاپی ہو گیا' : 'سادہ متن کی صورت میں کاپی کریں (Plain Text)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
