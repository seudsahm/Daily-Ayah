// 👑 Royal Islamic Theme System
// A luxurious, awe-inspiring palette designed to create a "Wow" feeling.
// Deep Emeralds, Shimmering Golds, and Midnight Blues.

import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// 💎 Royal Palette
export const Colors = {
  light: {
    // Primary: Deep Royal Emerald
    primary: '#004D40',
    onPrimary: '#FFFFFF',
    primaryContainer: '#00695C',
    onPrimaryContainer: '#E0F2F1',

    // Secondary: Luxurious Gold
    secondary: '#FFD700',
    onSecondary: '#3E2723',
    secondaryContainer: '#FFECB3',
    onSecondaryContainer: '#3E2723',

    // Tertiary: Midnight Blue (Depth)
    tertiary: '#1A237E',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#C5CAE9',
    onTertiaryContainer: '#1A237E',

    // Backgrounds: Warm Cream / Parchment
    background: '#FFFBE6',
    onBackground: '#1B5E20', // Dark Green Text
    surface: '#FFFFFF',
    onSurface: '#004D40',
    surfaceVariant: '#F0F4C3', // Light Lime/Gold tint
    onSurfaceVariant: '#33691E',

    // Feedback
    error: '#B00020',
    onError: '#FFFFFF',

    // Custom UI
    cardBackground: '#FFFFFF',
    tabBackground: '#004D40', // Dark Green Tab Bar
    tint: '#FFD700', // Gold Icons
    divider: '#FFD700', // Gold Dividers

    // Text Specific
    text: '#004D40',
    textSecondary: '#558B2F',
    arabicText: '#000000',
    goldText: '#B8860B', // Dark Goldenrod for text
  },
  dark: {
    // Primary: Lighter Emerald for Dark Mode
    primary: '#4DB6AC',
    onPrimary: '#00251A',
    primaryContainer: '#004D40',
    onPrimaryContainer: '#B2DFDB',

    // Secondary: Bright Gold
    secondary: '#FFD700',
    onSecondary: '#3E2723',
    secondaryContainer: '#FFC107',
    onSecondaryContainer: '#3E2723',

    // Tertiary: Deep Indigo
    tertiary: '#536DFE',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#1A237E',
    onTertiaryContainer: '#C5CAE9',

    // Backgrounds: Deep Midnight Green
    background: '#00251A',
    onBackground: '#E0F2F1',
    surface: '#004D40',
    onSurface: '#E0F2F1',
    surfaceVariant: '#00695C',
    onSurfaceVariant: '#B2DFDB',

    // Feedback
    error: '#CF6679',
    onError: '#000000',

    // Custom UI
    cardBackground: '#00382E', // Darker Green Card
    tabBackground: '#001510', // Very Dark Green
    tint: '#FFD700',
    divider: '#FFD700',

    // Text Specific
    text: '#E0F2F1',
    textSecondary: '#80CBC4',
    arabicText: '#FFFFFF',
    goldText: '#FFD700',
  },
};

// 📜 Majestic Typography
export const FONTS = {
  display: {
    large: { fontSize: 48, lineHeight: 56, letterSpacing: 0, fontWeight: 'bold' },
    medium: { fontSize: 36, lineHeight: 44, letterSpacing: 0, fontWeight: 'bold' },
    small: { fontSize: 30, lineHeight: 38, letterSpacing: 0, fontWeight: 'bold' },
  },
  headline: {
    large: { fontSize: 32, lineHeight: 40, fontWeight: '600' },
    medium: { fontSize: 28, lineHeight: 36, fontWeight: '600' },
    small: { fontSize: 24, lineHeight: 32, fontWeight: '600' },
  },
  title: {
    large: { fontSize: 22, lineHeight: 28, fontWeight: '600' },
    medium: { fontSize: 18, lineHeight: 24, fontWeight: '500', letterSpacing: 0.15 },
    small: { fontSize: 16, lineHeight: 22, fontWeight: '500', letterSpacing: 0.1 },
  },
  body: {
    large: { fontSize: 18, lineHeight: 26, letterSpacing: 0.5 },
    medium: { fontSize: 16, lineHeight: 22, letterSpacing: 0.25 },
    small: { fontSize: 14, lineHeight: 20, letterSpacing: 0.4 },
  },
  label: {
    large: { fontSize: 16, lineHeight: 22, letterSpacing: 0.1, fontWeight: 'bold' },
    medium: { fontSize: 14, lineHeight: 18, letterSpacing: 0.5, fontWeight: 'bold' },
    small: { fontSize: 12, lineHeight: 16, letterSpacing: 0.5, fontWeight: 'bold' },
  },
  arabic: {
    large: { fontSize: 38, lineHeight: 64, fontWeight: 'bold' }, // Larger for impact
    medium: { fontSize: 32, lineHeight: 54, fontWeight: 'bold' },
    small: { fontSize: 26, lineHeight: 44, fontWeight: 'bold' },
  }
};

// 🕌 Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
  screenPadding: 20,
};

// 🔘 Radius
export const RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 20,
  xl: 32,
  '2xl': 40,
  full: 9999,
};

// ✨ Golden Glow Shadows
export const ELEVATION = {
  none: {
    shadowColor: 'transparent',
    elevation: 0,
  },
  subtle: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#004D40', // Green shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  high: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  goldGlow: {
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  }
};

// 🌈 Royal Gradients
export const GRADIENTS = {
  // The main background: Deep Emerald to Midnight
  royalBackground: ['#004D40', '#00251A'],

  // Gold accents: Shimmering Gold
  gold: ['#FFD700', '#FDB931', '#FFD700'],

  // Card background: Subtle parchment or white fade
  card: ['#FFFFFF', '#F5F5F5'],

  // Dark mode card
  darkCard: ['#004D40', '#00382E'],

  // Button gradient
  primaryButton: ['#00695C', '#004D40'],
};

export const LAYOUT = {
  window: { width, height },
};
