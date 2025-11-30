// Utility for sharing ayahs
import { Share } from 'react-native';
import { DailyAyah, FavoriteAyah } from '../types/quran';

/**
 * Share an ayah via native share dialog
 */
export const shareAyah = async (
    ayah: DailyAyah | FavoriteAyah
): Promise<boolean> => {
    try {
        const message = formatAyahForSharing(ayah);

        const result = await Share.share({
            message,
        });

        return result.action === Share.sharedAction;
    } catch (error) {
        console.error('Error sharing ayah:', error);
        return false;
    }
};

/**
 * Format ayah text for sharing
 */
const formatAyahForSharing = (ayah: DailyAyah | FavoriteAyah): string => {
    const { arabic, translation, surahName, surahTransliteration } = ayah;
    const verseId = ayah.verseId;

    return `${arabic}

"${translation}"

— Quran ${surahTransliteration} (${surahName}), Verse ${verseId}

📖 Shared from Daily Ayah app`;
};
