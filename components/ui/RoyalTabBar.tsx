import { Colors, ELEVATION, FONTS, RADIUS, SPACING } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function RoyalTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const colors = Colors.light; // Force light/royal theme colors for consistency

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#004D40', '#00251A'] as any} // Deep Royal Gradient
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.tabBar}
            >
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const label =
                        options.tabBarLabel !== undefined
                            ? options.tabBarLabel
                            : options.title !== undefined
                                ? options.title
                                : route.name;

                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name, route.params);
                        }
                    };

                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                        });
                    };

                    // Icon mapping
                    let iconName: keyof typeof Ionicons.glyphMap = 'help';
                    if (route.name === 'index') iconName = isFocused ? 'moon' : 'moon-outline';
                    if (route.name === 'explore') iconName = isFocused ? 'heart' : 'heart-outline';
                    if (route.name === 'settings') iconName = isFocused ? 'settings' : 'settings-outline';

                    return (
                        <Pressable
                            key={route.key}
                            accessibilityRole="button"
                            accessibilityState={isFocused ? { selected: true } : {}}
                            accessibilityLabel={options.tabBarAccessibilityLabel}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            style={styles.tabItem}
                        >
                            {isFocused && (
                                <View style={styles.activeIndicator} />
                            )}

                            <Ionicons
                                name={iconName}
                                size={24}
                                color={isFocused ? '#FFD700' : 'rgba(255, 255, 255, 0.5)'}
                                style={isFocused ? (styles.activeIcon as any) : undefined}
                            />

                            {isFocused && (
                                <Text style={styles.label}>
                                    {label as string}
                                </Text>
                            )}
                        </Pressable>
                    );
                })}
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: SPACING.lg,
        left: SPACING.xl,
        right: SPACING.xl,
        alignItems: 'center',
    },
    tabBar: {
        flexDirection: 'row',
        height: 64,
        borderRadius: RADIUS.full,
        width: '100%',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingHorizontal: SPACING.sm,
        // Gold Border
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.3)',
        // Shadow
        ...ELEVATION.high,
        shadowColor: '#000',
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 10,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
    },
    activeIndicator: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 215, 0, 0.1)', // Subtle gold glow
        top: 4,
    },
    activeIcon: {
        textShadowColor: 'rgba(255, 215, 0, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
        marginBottom: 2,
    },
    label: {
        ...FONTS.label.small,
        color: '#FFD700',
        fontSize: 10,
        marginTop: 2,
    }
});
