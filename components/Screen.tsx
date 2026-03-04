import React from 'react';
import {
    StyleSheet,
    ViewStyle,
    ScrollView,
    ViewProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedView } from './themed-view';
import { Spacing } from '@/constants/spacing';
import { useThemeColor } from '@/hooks/use-theme-color';

type ScreenProps = ViewProps & {
    scroll?: boolean;
    contentContainerStyle?: ViewStyle;
};

export function Screen({
    children,
    style,
    scroll = false,
    contentContainerStyle,
}: ScreenProps) {

    const backgroundColor = useThemeColor({}, 'background');

    if (scroll) {
        return (
            <SafeAreaView style={[styles.safeArea, { backgroundColor }]}>
                <ScrollView
                    contentContainerStyle={[styles.container, contentContainerStyle]}
                >
                    {children}
                </ScrollView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={[styles.safeArea, { backgroundColor }]}>
            <ThemedView style={[styles.container, contentContainerStyle]}>
                {children}
            </ThemedView>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        flex: 1,
        padding: Spacing.md,
    },

});
