import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';

interface DailyAyahWidgetProps {
    surahName: string;
    verseNumber: number;
    arabic: string;
    translation: string;
}

export function DailyAyahWidget({
    surahName,
    verseNumber,
    arabic,
    translation,
}: DailyAyahWidgetProps) {
    return (
        <FlexWidget
            style={{
                height: 'match_parent',
                width: 'match_parent',
                backgroundColor: '#004D40', // Deep Emerald
                borderRadius: 16,
                padding: 16,
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            {/* Header */}
            <FlexWidget
                style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    width: 'match_parent',
                    marginBottom: 8,
                }}
            >
                <TextWidget
                    text={`${surahName} • ${verseNumber}`}
                    style={{
                        color: '#FFD700', // Gold
                        fontSize: 14,
                        fontWeight: 'bold',
                    }}
                />
                <TextWidget
                    text="Daily Ayah"
                    style={{
                        color: '#FFFFFF',
                        fontSize: 12,
                        opacity: 0.8,
                    }}
                />
            </FlexWidget>
            {/* Translation */}
            <TextWidget
                text={translation}
                style={{
                    color: '#E0F2F1',
                    fontSize: 12,
                    textAlign: 'center',
                    fontStyle: 'italic',
                }}
                maxLines={3}
            />
        </FlexWidget>
    );
}
