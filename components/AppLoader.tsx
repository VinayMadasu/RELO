import { useThemeColor } from '@/hooks/use-theme-color';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { Screen } from './Screen';

export function AppLoader() {
    const tint = useThemeColor({}, 'tint');

    return (
        <Screen contentContainerStyle={styles.container}>
            <ActivityIndicator size="large" color={tint} />
        </Screen>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});
