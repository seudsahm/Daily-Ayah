// Date utility functions for daily ayah management

/**
 * Get today's date in YYYY-MM-DD format
 */
export const getTodayDate = (): string => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

/**
 * Check if two dates are the same day
 */
export const isSameDay = (date1: string, date2: string): boolean => {
    return date1 === date2;
};

/**
 * Format date for display (e.g., "December 1, 2025")
 */
export const formatDateForDisplay = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

/**
 * Get timestamp for midnight tonight (for scheduling notifications)
 */
export const getMidnightTonight = (): Date => {
    const tonight = new Date();
    tonight.setHours(23, 59, 59, 999);
    return tonight;
};

/**
 * Parse time string (HH:MM) and create Date object for today at that time
 */
export const getTimeToday = (timeString: string): Date => {
    const [hours, minutes] = timeString.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
};
