import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';

type ColumnProps = ViewProps;

export function Column({ style, ...props }: ColumnProps) {
    return (
        <View
            style={[styles.column, style]}
            {...props}
        />
    );
}

const styles = StyleSheet.create({
    column: {
        flexDirection: 'column',
    },
});
