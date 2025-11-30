import { Colors, ELEVATION, GRADIENTS } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, ViewStyle, useColorScheme } from 'react-native';

interface FloatingButtonProps {
    icon: keyof typeof Ionicons.glyphMap;
    onPress: () => void;
    style?: ViewStyle;
    variant?: 'primary' | 'secondary' | 'gold';
    size?: 'small' | 'medium' | 'large';
}

export default function FloatingButton({
    icon,
    onPress,
    style,
    variant = 'primary',
    size = 'medium',
}: FloatingButtonProps) {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    // Determine gradient colors
    let gradientColors: string[];
    let iconColor;

    switch (variant) {
        case 'gold':
            gradientColors = GRADIENTS.gold;
            iconColor = '#3E2723'; // Dark brown for contrast on gold
            break;
        case 'secondary':
            gradientColors = [colors.surfaceVariant, colors.surfaceVariant];
            iconColor = colors.onSurfaceVariant;
            break;
        case 'primary':
        default:
            gradientColors = GRADIENTS.primaryButton;
            iconColor = '#FFFFFF';
            break;
    }

    // Determine size
    let buttonSize;
    let iconSize;

    switch (size) {
        case 'small':
            buttonSize = 44;
            iconSize = 22;
            break;
        case 'large':
            buttonSize = 72;
            iconSize = 32;
            break;
        case 'medium':
        default:
            buttonSize = 56;
            iconSize = 26;
            break;
    }

    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.container,
                {
                    width: buttonSize,
                    height: buttonSize,
                    borderRadius: buttonSize / 2, // Perfect circle
                    transform: [{ scale: pressed ? 0.95 : 1 }],
                    ...ELEVATION.medium,
                },
                style,
            ]}
        >
            <LinearGradient
                colors={gradientColors as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                    styles.gradient,
                    {
                        width: buttonSize,
                        height: buttonSize,
                        borderRadius: buttonSize / 2,
                    }
                ]}
            >
                <Ionicons name={icon} size={iconSize} color={iconColor} />
            </LinearGradient>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    gradient: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)', // Subtle shine border
    }
});
