import { Colors, ELEVATION, FONTS, GRADIENTS, RADIUS, SPACING } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';

interface AyahCardProps {
    arabic: string;
    translation: string;
    surahName: string;
    surahTransliteration: string;
    verseNumber: number;
}

export default function AyahCard({
    arabic,
    translation,
    surahName,
    surahTransliteration,
    verseNumber,
}: AyahCardProps) {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const isDark = colorScheme === 'dark';

    return (
        <View style={styles.container}>
            {/* Gold Border Glow */}
            <LinearGradient
                colors={GRADIENTS.gold as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.borderGradient}
            >
                <View style={[styles.cardContent, { backgroundColor: colors.cardBackground }]}>

                    {/* Decorative Header */}
                    <View style={styles.header}>
                        <View style={styles.decorationLine} />
                        <View style={[styles.surahBadge, { borderColor: colors.secondary }]}>
                            <Text style={[styles.surahText, { color: colors.primary }]}>
                                {surahTransliteration}
                            </Text>
                            <Text style={[styles.surahSubText, { color: colors.goldText }]}>
                                {surahName} • Verse {verseNumber}
                            </Text>
                        </View>
                        <View style={styles.decorationLine} />
                    </View>

                    {/* Arabic Text */}
                    <Text style={[styles.arabicText, { color: colors.arabicText }]}>
                        {arabic}
                    </Text>

                    {/* Ornate Divider */}
                    <View style={styles.dividerContainer}>
                        <View style={[styles.dividerLine, { backgroundColor: colors.divider }]} />
                        <View style={[styles.dividerDiamond, { backgroundColor: colors.secondary }]} />
                        <View style={[styles.dividerLine, { backgroundColor: colors.divider }]} />
                    </View>

                    {/* Translation */}
                    <Text style={[styles.translationText, { color: colors.text }]}>
                        {translation}
                    </Text>

                    {/* Footer Decoration */}
                    <View style={styles.footerDecoration}>
                        <Text style={{ color: colors.secondary, fontSize: 20 }}>❖</Text>
                    </View>

                </View>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: SPACING.lg,
        marginVertical: SPACING.md,
        ...ELEVATION.high,
    },
    borderGradient: {
        padding: 2, // Thickness of the gold border
        borderRadius: RADIUS.xl,
    },
    cardContent: {
        borderRadius: RADIUS.xl - 2, // Inner radius
        padding: SPACING.xl,
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.xl,
        width: '100%',
        justifyContent: 'center',
    },
    decorationLine: {
        height: 1,
        flex: 1,
        backgroundColor: '#FFD700', // Gold
        opacity: 0.5,
    },
    surahBadge: {
        paddingHorizontal: SPACING.lg,
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: RADIUS.lg,
        paddingVertical: SPACING.xs,
        marginHorizontal: SPACING.sm,
        backgroundColor: 'rgba(255, 215, 0, 0.1)', // Subtle gold tint
    },
    surahText: {
        ...FONTS.label.large,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    surahSubText: {
        ...FONTS.label.small,
        marginTop: 2,
    },
    arabicText: {
        ...FONTS.arabic.large,
        textAlign: 'center',
        marginBottom: SPACING.lg,
        paddingHorizontal: SPACING.sm,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '60%',
        marginBottom: SPACING.lg,
    },
    dividerLine: {
        height: 1,
        flex: 1,
        opacity: 0.6,
    },
    dividerDiamond: {
        width: 8,
        height: 8,
        transform: [{ rotate: '45deg' }],
        marginHorizontal: SPACING.sm,
    },
    translationText: {
        ...FONTS.body.large,
        textAlign: 'center',
        fontStyle: 'italic',
        lineHeight: 28,
    },
    footerDecoration: {
        marginTop: SPACING.xl,
        opacity: 0.8,
    },
});
