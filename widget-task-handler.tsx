import React from 'react';
import { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { DailyAyahWidget } from './components/DailyAyahWidget';
import storageService from './services/storageService';

const nameToWidget = {
    // HelloWidget will be the **name** with which we will reference our widget.
    DailyAyahWidget: (props: any) => (
        <DailyAyahWidget
            surahName={props.surahName || 'Al-Fatiha'}
            verseNumber={props.verseNumber || 1}
            arabic={props.arabic || 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'}
            translation={props.translation || 'In the name of Allah, the Entirely Merciful, the Especially Merciful.'}
        />
    ),
};

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
    const widgetInfo = props.widgetInfo;
    const widgetName = widgetInfo.widgetName as keyof typeof nameToWidget;
    const Widget = nameToWidget[widgetName];

    if (!Widget) {
        return;
    }

    // Fetch latest data
    let ayahData = {
        surahName: 'Daily Ayah',
        verseNumber: 0,
        arabic: 'Loading...',
        translation: 'Please open the app to sync.',
    };

    try {
        const dailyAyah = await storageService.getDailyAyah();
        if (dailyAyah) {
            ayahData = {
                surahName: dailyAyah.surahName,
                verseNumber: dailyAyah.verseId,
                arabic: dailyAyah.arabic,
                translation: dailyAyah.translation,
            };
        }
    } catch (error) {
        console.error('Error fetching ayah for widget:', error);
    }

    switch (props.widgetAction) {
        case 'WIDGET_ADDED':
        case 'WIDGET_UPDATE':
        case 'WIDGET_RESIZED':
            props.renderWidget(<Widget {...ayahData} />);
            break;

        default:
            break;
    }
}
