import React, { useState, useEffect } from 'react';
import { KhutbahTopic, UserSpeechNote } from '../types';
import { NotebookPen, Save, Check, Plus, Trash2, Printer } from 'lucide-react';

interface KhutbahNotesEditorProps {
  topic: KhutbahTopic;
  onPrintKhutbah: () => void;
}

export const KhutbahNotesEditor: React.FC<KhutbahNotesEditorProps> = ({
  topic,
  onPrintKhutbah,
}) => {
  const storageKey = `khatib_note_${topic.id}`;
  const [noteContent, setNoteContent] = useState<string>('');
  const [customPoints, setCustomPoints] = useState<string[]>([]);
  const [newPointInput, setNewPointInput] = useState<string>('');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  // Load existing note from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed: UserSpeechNote = JSON.parse(saved);
        setNoteContent(parsed.customNotes || '');
        setCustomPoints(parsed.customPoints || []);
      } else {
        setNoteContent('');
        setCustomPoints([]);
      }
    } catch {
      // fallback
    }
  }, [topic.id, storageKey]);

  const handleSave = () => {
    const payload: UserSpeechNote = {
      id: `note-${topic.id}`,
      topicId: topic.id,
      topicTitle: topic.topicUrdu,
      customNotes: noteContent,
      customPoints: customPoints,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(storageKey, JSON.stringify(payload));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleAddPoint = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPointInput.trim()) {
      setCustomPoints([...customPoints, newPointInput.trim()]);
      setNewPointInput('');
    }
  };

  const handleDeletePoint = (idx: number) => {
    setCustomPoints(customPoints.filter((_, i) => i !== idx));
  };

  return (
    <div id="khutbah-notes-editor" className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-amber-100 text-amber-900">
            <NotebookPen className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-lg font-bold urdu-text text-stone-900">
              خطیب کی ذاتی ڈائری و تیاری کے نوٹس
            </h3>
            <p className="text-xs text-stone-500 urdu-naskh-text">
              موضوع: {topic.topicUrdu} (آپ کے نوٹس براؤزر میں خودکار طور پر محفوظ رہیں گے)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onPrintKhutbah}
            className="p-2 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
            title="مکمل خطبہ پرنٹ کریں"
          >
            <Printer className="w-4 h-4 text-stone-600" />
            <span>پرنٹ کریں</span>
          </button>

          <button
            onClick={handleSave}
            className="p-2 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
          >
            {isSaved ? <Check className="w-4 h-4 text-amber-300" /> : <Save className="w-4 h-4" />}
            <span>{isSaved ? 'محفوظ ہو گئے!' : 'نوٹس محفوظ کریں'}</span>
          </button>
        </div>
      </div>

      {/* Custom Key Speech Points list */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-stone-800 urdu-naskh-text flex items-center gap-1.5">
          <span>اہم نکات و ترتیبی خاکہ (آپ کے ذاتی نکات):</span>
        </h4>

        {customPoints.length > 0 && (
          <div className="space-y-2 bg-stone-50 p-3.5 rounded-xl border border-stone-200/80">
            {customPoints.map((pt, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 p-2 rounded-lg bg-white border border-stone-200"
              >
                <div className="flex items-center gap-2 flex-1">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <span className="urdu-naskh-text text-sm text-stone-800 font-medium">
                    {pt}
                  </span>
                </div>
                <button
                  onClick={() => handleDeletePoint(idx)}
                  className="text-stone-400 hover:text-red-600 p-1 transition-colors"
                  title="حذف کریں"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Add new point input */}
        <form onSubmit={handleAddPoint} className="flex gap-2">
          <input
            type="text"
            value={newPointInput}
            onChange={(e) => setNewPointInput(e.target.value)}
            placeholder="نیا نکتہ شامل کریں (مثلاً: دورِ حاضر کے تقاضے، نوجوانوں کی اصلاح)..."
            className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-4 py-2 text-sm urdu-naskh-text focus:outline-none focus:border-emerald-500"
          />
          <button
            type="submit"
            disabled={!newPointInput.trim()}
            className="px-4 py-2 bg-stone-800 hover:bg-stone-900 disabled:opacity-50 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            <span>شامل کریں</span>
          </button>
        </form>
      </div>

      {/* Freeform Notes Textarea */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-stone-800 urdu-naskh-text">
          تفصیلی نوٹس، اضافی دلائل و اشعار:
        </label>
        <textarea
          rows={6}
          value={noteContent}
          onChange={(e) => setNoteContent(e.target.value)}
          placeholder="یہاں اپنے ذاتی نکات، واقعات، بزرگوں کے ارشادات یا وقتی اعلانات تحریر فرمائیں..."
          className="w-full bg-amber-50/30 border border-amber-200/80 rounded-xl p-4 text-base urdu-text focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 text-stone-900 leading-relaxed"
          dir="rtl"
        />
      </div>
    </div>
  );
};
