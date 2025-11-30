// Service for loading and managing Quran data
import quranData from '../assets/quran_en.json';
import { Surah } from '../types/quran';

class QuranService {
    private surahs: Surah[];

    constructor() {
        this.surahs = quranData as Surah[];
    }

    /**
     * Get a random ayah from the entire Quran
     */
    getRandomAyah() {
        // Pick random surah (1-114)
        const randomSurahIndex = Math.floor(Math.random() * this.surahs.length);
        const surah = this.surahs[randomSurahIndex];

        // Pick random verse from that surah
        const randomVerseIndex = Math.floor(Math.random() * surah.verses.length);
        const verse = surah.verses[randomVerseIndex];

        return {
            surah,
            verse,
            surahId: surah.id,
            verseId: verse.id,
        };
    }

    /**
     * Get a specific ayah by surah ID and verse ID
     */
    getAyahById(surahId: number, verseId: number) {
        const surah = this.surahs.find((s) => s.id === surahId);
        if (!surah) {
            throw new Error(`Surah with ID ${surahId} not found`);
        }

        const verse = surah.verses.find((v) => v.id === verseId);
        if (!verse) {
            throw new Error(`Verse ${verseId} not found in Surah ${surahId}`);
        }

        return {
            surah,
            verse,
            surahId: surah.id,
            verseId: verse.id,
        };
    }

    /**
     * Get total number of surahs
     */
    getTotalSurahs(): number {
        return this.surahs.length;
    }

    /**
     * Get all surahs
     */
    getAllSurahs(): Surah[] {
        return this.surahs;
    }
}

// Export singleton instance
export default new QuranService();
