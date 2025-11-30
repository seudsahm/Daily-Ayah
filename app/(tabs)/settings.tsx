// 👑 Settings Screen - Royal Design
import { Colors, ELEVATION, FONTS, GRADIENTS, RADIUS, SPACING } from '@/constants/theme';
import notificationService from '@/services/notificationService';
import storageService from '@/services/storageService';
import { NotificationSettings } from '@/types/quran';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Platform,
    Pressable,
    StatusBar as RNStatusBar,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    useColorScheme,
    View,
} from 'react-native';

export default function SettingsScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const [settings, setSettings] = useState<NotificationSettings>({
        enabled: false,
        time: '08:00',
    });
    const [showTimePicker, setShowTimePicker] = useState(false);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const savedSettings = await storageService.getNotificationSettings();
            setSettings(savedSettings);
        } catch (error) {
            console.error('Error loading settings:', error);
        }
    };

    const handleToggleNotifications = async (value: boolean) => {
        try {
            if (value) {
                const hasPermission = await notificationService.requestPermissions();
                if (!hasPermission) {
                    Alert.alert('Permission Required', 'Please enable notifications in settings.');
                    return;
                }
                await notificationService.scheduleDailyNotification(settings.time);
                const newSettings = { ...settings, enabled: true };
                setSettings(newSettings);
                await storageService.storeNotificationSettings(newSettings);
            } else {
                await notificationService.cancelAllNotifications();
                const newSettings = { ...settings, enabled: false };
                setSettings(newSettings);
                await storageService.storeNotificationSettings(newSettings);
            }
        } catch (error) {
            console.error('Error toggling notifications:', error);
        }
    };

    const handleTimeChange = async (event: any, selectedTime?: Date) => {
        setShowTimePicker(Platform.OS === 'ios');
        if (selectedTime) {
            const hours = selectedTime.getHours().toString().padStart(2, '0');
            const minutes = selectedTime.getMinutes().toString().padStart(2, '0');
            const newTime = `${hours}:${minutes}`;

            const newSettings = { ...settings, time: newTime };
            setSettings(newSettings);
            await storageService.storeNotificationSettings(newSettings);

            if (settings.enabled) {
                await notificationService.scheduleDailyNotification(newTime);
            }
        }
    };

    const SectionHeader = ({ title }: { title: string }) => (
        <Text style={[styles.sectionHeader, { color: colors.secondary }]}>{title}</Text>
    );

    const SettingItem = ({
        icon,
        title,
        subtitle,
        action
    }: {
        icon: keyof typeof Ionicons.glyphMap,
        title: string,
        subtitle?: string,
        action: React.ReactNode
    }) => (
        <View style={[styles.settingItem, { backgroundColor: colors.surface }]}>
            <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.primaryContainer }]}>
                    <Ionicons name={icon} size={24} color={colors.primary} />
                </View>
                <View style={styles.textContainer}>
                    <Text style={[styles.settingTitle, { color: colors.onSurface }]}>{title}</Text>
                    {subtitle && <Text style={[styles.settingSubtitle, { color: colors.textSecondary }]}>{subtitle}</Text>}
                </View>
            </View>
            {action}
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <LinearGradient colors={GRADIENTS.royalBackground as any} style={styles.background}>

                <View style={styles.header}>
                    <Text style={[styles.headerTitle, { color: '#FFFFFF' }]}>Settings</Text>
                </View>

                <ScrollView contentContainerStyle={styles.content}>
                    <SectionHeader title="Notifications" />

                    <View style={styles.sectionContainer}>
                        <SettingItem
                            icon="notifications"
                            title="Daily Reminder"
                            subtitle="Receive a verse every day"
                            action={
                                <Switch
                                    value={settings.enabled}
                                    onValueChange={handleToggleNotifications}
                                    trackColor={{ false: colors.surfaceVariant, true: colors.primary }}
                                    thumbColor={colors.secondary}
                                />
                            }
                        />

                        <Pressable onPress={() => setShowTimePicker(true)} disabled={!settings.enabled}>
                            <SettingItem
                                icon="time"
                                title="Reminder Time"
                                subtitle={settings.time}
                                action={
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <Text style={{ color: colors.primary, marginRight: 8, fontWeight: 'bold' }}>
                                            {settings.time}
                                        </Text>
                                        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                                    </View>
                                }
                            />
                        </Pressable>
                    </View>

                    <SectionHeader title="About" />
                    <View style={styles.sectionContainer}>
                        <View style={[styles.aboutCard, { backgroundColor: colors.surface }]}>
                            <Ionicons name="moon" size={48} color={colors.primary} style={{ marginBottom: 16 }} />
                            <Text style={[styles.aboutTitle, { color: colors.primary }]}>Daily Ayah</Text>
                            <Text style={[styles.aboutVersion, { color: colors.textSecondary }]}>v1.0.0</Text>
                            <Text style={[styles.aboutDesc, { color: colors.onSurface }]}>
                                Designed to bring peace, reflection, and beauty to your daily life.
                            </Text>
                        </View>
                    </View>

                    {settings.enabled && (
                        <Pressable
                            onPress={() => notificationService.sendTestNotification()}
                            style={styles.testButtonContainer}
                        >
                            <LinearGradient
                                colors={GRADIENTS.gold as any}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.testButton}
                            >
                                <Text style={[styles.testButtonText, { color: '#3E2723' }]}>
                                    Send Test Notification
                                </Text>
                            </LinearGradient>
                        </Pressable>
                    )}
                </ScrollView>

                {showTimePicker && (
                    <DateTimePicker
                        value={new Date()}
                        mode="time"
                        is24Hour={true}
                        display="default"
                        onChange={handleTimeChange}
                    />
                )}
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        flex: 1,
        paddingTop: RNStatusBar.currentHeight || 0,
    },
    header: {
        paddingHorizontal: SPACING.xl,
        paddingVertical: SPACING.lg,
        alignItems: 'center',
    },
    headerTitle: {
        ...FONTS.headline.large,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    content: {
        padding: SPACING.lg,
        paddingBottom: 120, // Increased padding for Tab Bar
    },
    sectionHeader: {
        ...FONTS.label.large,
        marginBottom: SPACING.sm,
        marginLeft: SPACING.xs,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    sectionContainer: {
        marginBottom: SPACING.xl,
        borderRadius: RADIUS.lg,
        overflow: 'hidden',
        ...ELEVATION.medium,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SPACING.lg,
        marginBottom: 1,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: RADIUS.full,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SPACING.md,
    },
    textContainer: {
        flex: 1,
    },
    settingTitle: {
        ...FONTS.body.large,
        fontWeight: '600',
    },
    settingSubtitle: {
        ...FONTS.body.small,
    },
    aboutCard: {
        padding: SPACING.xl,
        alignItems: 'center',
        borderRadius: RADIUS.lg,
    },
    aboutTitle: {
        ...FONTS.headline.medium,
        fontWeight: 'bold',
    },
    aboutVersion: {
        ...FONTS.label.medium,
        marginBottom: SPACING.md,
    },
    aboutDesc: {
        ...FONTS.body.medium,
        textAlign: 'center',
        fontStyle: 'italic',
    },
    testButtonContainer: {
        marginTop: SPACING.md,
        ...ELEVATION.medium,
    },
    testButton: {
        padding: SPACING.md,
        borderRadius: RADIUS.full,
        alignItems: 'center',
    },
    testButtonText: {
        ...FONTS.label.large,
        fontWeight: 'bold',
    },
});
