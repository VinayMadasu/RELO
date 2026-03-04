import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';

type RowProps = ViewProps;

export function Row({ style, ...props }: RowProps) {
    return (
        <View
            style={[styles.row, style]}
            {...props}
        />
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});
