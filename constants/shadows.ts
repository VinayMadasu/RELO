import { Platform } from 'react-native';

export const Shadows = {
    sm: Platform.select({
        ios: {
            shadowColor: '#000',
            shadowOpacity: 0.1,
            shadowRadius: 4,
            shadowOffset: { width: 0, height: 2 },
        },
        android: {
            elevation: 2,
        },
    }),
    md: Platform.select({
        ios: {
            shadowColor: '#000',
            shadowOpacity: 0.15,
            shadowRadius: 6,
            shadowOffset: { width: 0, height: 3 },
        },
        android: {
            elevation: 4,
        },
    }),
};
