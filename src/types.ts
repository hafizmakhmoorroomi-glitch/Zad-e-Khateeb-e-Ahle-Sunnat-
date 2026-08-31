export interface QuranicVerse {
  id: string;
  arabicText: string;
  surahName: string;
  surahNumber?: number;
  verseNumber: number | string;
  urduTranslation: string;
  tafsirNukat?: string;
}

export interface HadithItem {
  id: string;
  arabicText: string;
  narrator?: string;
  bookReference: string;
  urduTranslation: string;
  authenticityStatus?: string;
  darsNukat?: string;
}

export interface SaifiTasawwufInsight {
  included: boolean;
  title: string;
  quoteOrPoint: string;
  referenceOrAkabir: string;
  spiritualLesson?: string;
}

export interface AsharItem {
  sher: string;
  poet?: string;
}

export interface KhutbahTopic {
  id: string;
  topicUrdu: string;
  arabicTitle: string;
  category: string;
  summary: string;
  quranicVerses: QuranicVerse[];
  ahadith: HadithItem[];
  saifiTasawwufInsight?: SaifiTasawwufInsight;
  khutbahOutline: string[];
  duaKhatima: string;
  ashar?: AsharItem[];
  isCustom?: boolean;
  createdAt?: string;
}

export interface CategoryDefinition {
  id: string;
  name: string;
  iconName: string;
  description: string;
  topics: string[];
}

export interface UserSpeechNote {
  id: string;
  topicId: string;
  topicTitle: string;
  customNotes: string;
  customPoints: string[];
  updatedAt: string;
}

export type ViewMode = 'study' | 'rostrum' | 'notes' | 'saved';
