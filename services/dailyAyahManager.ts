// Manager for daily ayah logic - determines when to show new ayah
import { DailyAyah } from '../types/quran';
import { getTodayDate, isSameDay } from '../utils/dateUtils';
import quranService from './quranService';
import storageService from './storageService';

class DailyAyahManager {
    /**
     * Get today's ayah - either from cache or generate new one
     */
    async getTodaysAyah(): Promise<DailyAyah> {
        try {
            // Get stored ayah
            const storedAyah = await storageService.getDailyAyah();
            const today = getTodayDate();

            // If stored ayah exists and is from today, return it
            if (storedAyah && isSameDay(storedAyah.date, today)) {
                return storedAyah;
            }

            // Otherwise, generate new ayah
            return await this.generateNewAyah();
        } catch (error) {
            console.error('Error getting todays ayah:', error);
            throw error;
        }
    }

    /**
     * Generate a new random ayah and store it
     */
    async generateNewAyah(): Promise<DailyAyah> {
        try {
            const { surah, verse, surahId, verseId } = quranService.getRandomAyah();
            const today = getTodayDate();

            const dailyAyah: DailyAyah = {
                date: today,
                surahId,
                verseId,
                arabic: verse.text,
                translation: verse.translation,
                surahName: surah.name,
                surahTransliteration: surah.transliteration,
                surahTranslation: surah.translation,
            };

            // Store the new ayah
            await storageService.storeDailyAyah(dailyAyah);

            // Request widget update
            try {
                const { requestWidgetUpdate } = require('react-native-android-widget');
                requestWidgetUpdate({
                    widgetName: 'DailyAyahWidget',
                    renderWidget: (props: any) => {
                        // This function is only used for type inference in this context
                        // The actual rendering happens in the background task
                        return null;
                    },
                    widgetProps: {
                        surahName: dailyAyah.surahName,
                        verseNumber: dailyAyah.verseId,
                        arabic: dailyAyah.arabic,
                        translation: dailyAyah.translation,
                    }
                });
            } catch (e) {
                // Ignore errors if widget package is not available (e.g. iOS)
                console.log('Widget update skipped:', e);
            }

            return dailyAyah;
        } catch (error) {
            console.error('Error generating new ayah:', error);
            throw error;
        }
    }

    /**
     * Force refresh - get a new random ayah even if one exists for today
     * (for testing or user preference)
     */
    async forceRefresh(): Promise<DailyAyah> {
        return await this.generateNewAyah();
    }
}

export default new DailyAyahManager();
