// 👑 Today's Ayah Screen - Royal Islamic Design
import AyahCard from '@/components/AyahComponents/AyahCard';
import FloatingButton from '@/components/AyahComponents/FloatingButton';
import { Colors, FONTS, GRADIENTS, SPACING } from '@/constants/theme';
import dailyAyahManager from '@/services/dailyAyahManager';
import storageService from '@/services/storageService';
import { DailyAyah, FavoriteAyah } from '@/types/quran';
import { shareAyah } from '@/utils/shareUtils';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StatusBar as RNStatusBar,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View
} from 'react-native';

export default function TodaysAyahScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [ayah, setAyah] = useState<DailyAyah | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    loadTodaysAyah();
  }, []);

  const loadTodaysAyah = async () => {
    try {
      setLoading(true);
      const todaysAyah = await dailyAyahManager.getTodaysAyah();
      setAyah(todaysAyah);

      const inFavorites = await storageService.isInFavorites(
        todaysAyah.surahId,
        todaysAyah.verseId
      );
      setIsFavorite(inFavorites);
    } catch (error) {
      console.error('Error loading ayah:', error);
      Alert.alert('Error', 'Failed to load today\'s ayah.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    try {
      setLoading(true);
      const newAyah = await dailyAyahManager.forceRefresh();
      setAyah(newAyah);
      setIsFavorite(false);
    } catch (error) {
      console.error('Error refreshing ayah:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (!ayah) return;
    await shareAyah(ayah);
  };

  const handleFavorite = async () => {
    if (!ayah) return;

    try {
      if (isFavorite) {
        const favorites = await storageService.getFavorites();
        const favorite = favorites.find(
          (f) => f.surahId === ayah.surahId && f.verseId === ayah.verseId
        );
        if (favorite) {
          await storageService.removeFromFavorites(favorite.id);
          setIsFavorite(false);
        }
      } else {
        const favorite: FavoriteAyah = {
          id: `${ayah.surahId}-${ayah.verseId}-${Date.now()}`,
          surahId: ayah.surahId,
          verseId: ayah.verseId,
          arabic: ayah.arabic,
          translation: ayah.translation,
          surahName: ayah.surahName,
          surahTransliteration: ayah.surahTransliteration,
          addedAt: new Date().toISOString(),
        };
        await storageService.addToFavorites(favorite);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Full Screen Royal Gradient Background */}
      <LinearGradient
        colors={GRADIENTS.royalBackground as any}
        style={styles.background}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Majestic Header */}
          <View style={styles.header}>
            <Text style={[styles.dateText, { color: colors.secondary }]}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </Text>
            <Text style={[styles.titleText, { color: '#FFFFFF' }]}>
              Daily Guidance
            </Text>
            <View style={[styles.headerLine, { backgroundColor: colors.secondary }]} />
          </View>

          {/* Content */}
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.secondary} />
            </View>
          ) : ayah ? (
            <View style={styles.cardContainer}>
              <AyahCard
                arabic={ayah.arabic}
                translation={ayah.translation}
                surahName={ayah.surahName}
                surahTransliteration={ayah.surahTransliteration}
                verseNumber={ayah.verseId}
              />
            </View>
          ) : null}

          {/* Royal Bottom Actions - Moved inside ScrollView */}
          {!loading && ayah && (
            <View style={styles.actionBar}>
              <FloatingButton
                icon={isFavorite ? "heart" : "heart-outline"}
                onPress={handleFavorite}
                variant={isFavorite ? "gold" : "secondary"}
                size="medium"
              />

              <FloatingButton
                icon="share-social"
                onPress={handleShare}
                variant="gold" // Main action is Gold
                size="large"
              />

              <FloatingButton
                icon="refresh"
                onPress={handleRefresh}
                variant="secondary"
                size="medium"
              />
            </View>
          )}
        </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120, // Increased padding for Tab Bar
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
    alignItems: 'center',
  },
  dateText: {
    ...FONTS.label.medium,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: SPACING.xs,
    opacity: 0.9,
  },
  titleText: {
    ...FONTS.display.medium,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  headerLine: {
    width: 60,
    height: 3,
    borderRadius: 2,
    marginTop: SPACING.sm,
    opacity: 0.8,
  },
  loadingContainer: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContainer: {
    paddingTop: SPACING.md,
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.xl,
    marginTop: SPACING.xl,
    marginBottom: SPACING.lg,
  },
});
