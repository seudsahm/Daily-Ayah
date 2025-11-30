// 👑 Favorites Screen - Royal List
import { Colors, ELEVATION, FONTS, GRADIENTS, RADIUS, SPACING } from '@/constants/theme';
import storageService from '@/services/storageService';
import { FavoriteAyah } from '@/types/quran';
import { shareAyah } from '@/utils/shareUtils';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

export default function FavoritesScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [favorites, setFavorites] = useState<FavoriteAyah[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = async () => {
    try {
      const favs = await storageService.getFavorites();
      setFavorites(favs);
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const handleRemove = async (id: string) => {
    Alert.alert(
      'Remove',
      'Remove from favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await storageService.removeFromFavorites(id);
            setFavorites((prev) => prev.filter((f) => f.id !== id));
          },
        },
      ]
    );
  };

  const renderItem = ({ item }: { item: FavoriteAyah }) => (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <View style={styles.cardHeader}>
        <View style={[styles.badge, { borderColor: colors.secondary }]}>
          <Text style={[styles.badgeText, { color: colors.primary }]}>
            {item.surahTransliteration} {item.verseId}
          </Text>
        </View>
        <View style={styles.actions}>
          <Pressable
            onPress={() => shareAyah(item)}
            style={({ pressed }) => [styles.iconButton, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Ionicons name="share-social" size={22} color={colors.secondary} />
          </Pressable>
          <Pressable
            onPress={() => handleRemove(item.id)}
            style={({ pressed }) => [styles.iconButton, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Ionicons name="trash-outline" size={22} color={colors.error} />
          </Pressable>
        </View>
      </View>

      <Text style={[styles.arabic, { color: colors.arabicText }]} numberOfLines={2}>
        {item.arabic}
      </Text>

      <View style={[styles.divider, { backgroundColor: colors.secondary }]} />

      <Text style={[styles.translation, { color: colors.textSecondary }]} numberOfLines={2}>
        {item.translation}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient colors={GRADIENTS.royalBackground as any} style={styles.background}>

        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: '#FFFFFF' }]}>Favorites</Text>
          <Text style={[styles.headerSubtitle, { color: colors.secondary }]}>
            {favorites.length} Saved Verses
          </Text>
        </View>

        <FlatList
          data={favorites}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="heart-outline" size={80} color="rgba(255,255,255,0.3)" />
              <Text style={[styles.emptyText, { color: 'rgba(255,255,255,0.7)' }]}>
                Your cherished verses will appear here
              </Text>
            </View>
          }
        />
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
  headerSubtitle: {
    ...FONTS.label.medium,
    marginTop: SPACING.xs,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  listContent: {
    padding: SPACING.lg,
    paddingBottom: 120, // Increased padding for Tab Bar
  },
  card: {
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...ELEVATION.medium,
    borderLeftWidth: 4,
    borderLeftColor: '#FFD700', // Gold accent on left
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  badge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
  },
  badgeText: {
    ...FONTS.label.medium,
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  iconButton: {
    padding: 4,
  },
  arabic: {
    ...FONTS.arabic.small,
    textAlign: 'right',
    marginBottom: SPACING.sm,
  },
  divider: {
    height: 1,
    width: '30%',
    marginVertical: SPACING.sm,
    opacity: 0.5,
  },
  translation: {
    ...FONTS.body.medium,
    fontStyle: 'italic',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
    gap: SPACING.lg,
  },
  emptyText: {
    ...FONTS.body.large,
    textAlign: 'center',
    width: '70%',
  },
});
