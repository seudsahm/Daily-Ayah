// Type definitions for Quran data structures

export interface Verse {
  id: number;
  text: string;
  translation: string;
}

export interface Surah {
  id: number;
  name: string;
  transliteration: string;
  translation: string;
  type: 'meccan' | 'medinan';
  total_verses: number;
  verses: Verse[];
}

export interface DailyAyah {
  date: string; // YYYY-MM-DD format
  surahId: number;
  verseId: number;
  arabic: string;
  translation: string;
  surahName: string;
  surahTransliteration: string;
  surahTranslation: string;
}

export interface FavoriteAyah {
  id: string; // unique identifier
  surahId: number;
  verseId: number;
  arabic: string;
  translation: string;
  surahName: string;
  surahTransliteration: string;
  addedAt: string; // timestamp
}

export interface NotificationSettings {
  enabled: boolean;
  time: string; // HH:MM format (24-hour)
}
