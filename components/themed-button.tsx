import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import {
    Pressable,
    StyleSheet,
    TextStyle,
    ViewStyle,
} from 'react-native';
import { ThemedText } from './themed-text';

type Variant = 'primary' | 'secondary' | 'outline';

type ThemedButtonProps = {
    title: string;
    onPress: () => void;
    variant?: Variant;
    style?: ViewStyle;
    textStyle?: TextStyle;
};

export function ThemedButton({
    title,
    onPress,
    variant = 'primary',
    style,
    textStyle,
}: ThemedButtonProps) {
    const tint = useThemeColor({}, 'tint');
    const icon = useThemeColor({}, 'icon');
    const textColor = useThemeColor({}, 'text');

    const getStyles = () => {
        switch (variant) {
            case 'secondary':
                return {
                    backgroundColor: icon,
                    borderWidth: 0,
                };
            case 'outline':
                return {
                    backgroundColor: 'transparent',
                    borderWidth: 1,
                    borderColor: tint,
                };
            default:
                return {
                    backgroundColor: tint,
                    borderWidth: 0,
                };
        }
    };

    const variantStyles = getStyles();

    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                variantStyles,
                { opacity: pressed ? 0.7 : 1 },
                style,
            ]}
        >
            <ThemedText
                style={[
                    styles.text,
                    variant === 'outline'
                        ? { color: tint }
                        : { color: useThemeColor({}, 'background') === '#151718' ? '#000000' : '#ffffff' },


                    textStyle,
                ]}
            >
                {title}
            </ThemedText>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontWeight: '600',
    },
});
