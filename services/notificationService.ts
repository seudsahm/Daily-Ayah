// Service for managing daily notifications
import * as Notifications from 'expo-notifications';

// Configure notification behavior (using recommended properties)
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

class NotificationService {
    /**
     * Request notification permissions
     */
    async requestPermissions(): Promise<boolean> {
        try {
            const { status: existingStatus } = await Notifications.getPermissionsAsync();
            let finalStatus = existingStatus;

            if (existingStatus !== 'granted') {
                const { status } = await Notifications.requestPermissionsAsync();
                finalStatus = status;
            }

            return finalStatus === 'granted';
        } catch (error) {
            console.error('Error requesting notification permissions:', error);
            return false;
        }
    }

    /**
     * Schedule daily notification at specified time
     * Uses time interval instead of calendar for Android compatibility
     */
    async scheduleDailyNotification(timeString: string): Promise<void> {
        try {
            // Cancel existing notifications first
            await this.cancelAllNotifications();

            // Parse time (HH:MM format)
            const [hours, minutes] = timeString.split(':').map(Number);

            // Calculate seconds until the target time today
            const now = new Date();
            const target = new Date();
            target.setHours(hours, minutes, 0, 0);

            // If target time has passed today, schedule for tomorrow
            if (target <= now) {
                target.setDate(target.getDate() + 1);
            }

            const secondsUntilTarget = Math.floor((target.getTime() - now.getTime()) / 1000);

            // Schedule notification with daily repeat
            await Notifications.scheduleNotificationAsync({
                content: {
                    title: '🌙 Your Daily Ayah is Ready',
                    body: 'Open the app to read today\'s verse from the Quran',
                    sound: true,
                    data: { screen: 'home' },
                },
                trigger: {
                    seconds: secondsUntilTarget,
                    repeats: true,
                },
            });

            console.log(`Daily notification scheduled for ${timeString} (in ${secondsUntilTarget} seconds)`);
        } catch (error) {
            console.error('Error scheduling notification:', error);
            throw error;
        }
    }

    /**
     * Cancel all scheduled notifications
     */
    async cancelAllNotifications(): Promise<void> {
        try {
            await Notifications.cancelAllScheduledNotificationsAsync();
            console.log('All notifications cancelled');
        } catch (error) {
            console.error('Error cancelling notifications:', error);
            throw error;
        }
    }

    /**
     * Send test notification immediately
     */
    async sendTestNotification(): Promise<void> {
        try {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title: '🌙 Daily Ayah Test',
                    body: 'This is what your daily reminder will look like!',
                    sound: true,
                },
                trigger: {
                    seconds: 2,
                },
            });
        } catch (error) {
            console.error('Error sending test notification:', error);
            throw error;
        }
    }

    /**
     * Check if notifications are enabled
     */
    async checkPermissions(): Promise<boolean> {
        try {
            const { status } = await Notifications.getPermissionsAsync();
            return status === 'granted';
        } catch (error) {
            console.error('Error checking notification permissions:', error);
            return false;
        }
    }
}

export default new NotificationService();
