// Service for managing AsyncStorage operations
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DailyAyah, FavoriteAyah, NotificationSettings } from '../types/quran';

const KEYS = {
    DAILY_AYAH: '@daily_ayah',
    FAVORITES: '@favorites',
    NOTIFICATION_SETTINGS: '@notification_settings',
};

class StorageService {
    /**
     * Store today's ayah
     */
    async storeDailyAyah(ayah: DailyAyah): Promise<void> {
        try {
            await AsyncStorage.setItem(KEYS.DAILY_AYAH, JSON.stringify(ayah));
        } catch (error) {
            console.error('Error storing daily ayah:', error);
            throw error;
        }
    }

    /**
     * Get stored daily ayah
     */
    async getDailyAyah(): Promise<DailyAyah | null> {
        try {
            const data = await AsyncStorage.getItem(KEYS.DAILY_AYAH);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error getting daily ayah:', error);
            return null;
        }
    }

    /**
     * Add ayah to favorites
     */
    async addToFavorites(favorite: FavoriteAyah): Promise<void> {
        try {
            const favorites = await this.getFavorites();

            // Check if already in favorites
            const exists = favorites.some(
                (f) => f.surahId === favorite.surahId && f.verseId === favorite.verseId
            );

            if (!exists) {
                favorites.push(favorite);
                await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(favorites));
            }
        } catch (error) {
            console.error('Error adding to favorites:', error);
            throw error;
        }
    }

    /**
     * Remove ayah from favorites
     */
    async removeFromFavorites(id: string): Promise<void> {
        try {
            const favorites = await this.getFavorites();
            const updated = favorites.filter((f) => f.id !== id);
            await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(updated));
        } catch (error) {
            console.error('Error removing from favorites:', error);
            throw error;
        }
    }

    /**
     * Get all favorites
     */
    async getFavorites(): Promise<FavoriteAyah[]> {
        try {
            const data = await AsyncStorage.getItem(KEYS.FAVORITES);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error getting favorites:', error);
            return [];
        }
    }

    /**
     * Check if ayah is in favorites
     */
    async isInFavorites(surahId: number, verseId: number): Promise<boolean> {
        try {
            const favorites = await this.getFavorites();
            return favorites.some(
                (f) => f.surahId === surahId && f.verseId === verseId
            );
        } catch (error) {
            console.error('Error checking favorites:', error);
            return false;
        }
    }

    /**
     * Store notification settings
     */
    async storeNotificationSettings(settings: NotificationSettings): Promise<void> {
        try {
            await AsyncStorage.setItem(KEYS.NOTIFICATION_SETTINGS, JSON.stringify(settings));
        } catch (error) {
            console.error('Error storing notification settings:', error);
            throw error;
        }
    }

    /**
     * Get notification settings
     */
    async getNotificationSettings(): Promise<NotificationSettings> {
        try {
            const data = await AsyncStorage.getItem(KEYS.NOTIFICATION_SETTINGS);
            return data ? JSON.parse(data) : { enabled: false, time: '08:00' };
        } catch (error) {
            console.error('Error getting notification settings:', error);
            return { enabled: false, time: '08:00' };
        }
    }

    /**
     * Clear all storage (for debugging)
     */
    async clearAll(): Promise<void> {
        try {
            await AsyncStorage.multiRemove([
                KEYS.DAILY_AYAH,
                KEYS.FAVORITES,
                KEYS.NOTIFICATION_SETTINGS,
            ]);
        } catch (error) {
            console.error('Error clearing storage:', error);
            throw error;
        }
    }
}

export default new StorageService();
