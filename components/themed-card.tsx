import React from 'react';
import { StyleSheet, ViewProps } from 'react-native';
import { ThemedView } from './themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Shadows } from '@/constants/shadows';

type ThemedCardProps = ViewProps;

export function ThemedCard({ style, ...props }: ThemedCardProps) {
    const borderColor = useThemeColor({}, 'icon');

    return (
        <ThemedView
            style={[
                styles.card,
                Shadows.sm,
                { borderColor },
                style,
            ]}
            {...props}
        />
    );

}

const styles = StyleSheet.create({
    card: {
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
    },
});
