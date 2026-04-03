import { Platform, StyleSheet } from 'react-native';

const ink = '28, 25, 23';

export const shadowCard = Platform.select({
  web: {
    boxShadow: `0 1px 0 rgba(${ink}, 0.04), 0 4px 16px rgba(${ink}, 0.07), 0 0 0 1px rgba(${ink}, 0.04)`,
  },
  ios: {
    shadowColor: '#1c1917',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  android: { elevation: 3 },
  default: {},
});

export const radius = { sm: 10, md: 14, lg: 20, pill: 999 };

export const spacing = { xs: 6, sm: 10, md: 16, lg: 22, xl: 32 };

export const typography = StyleSheet.create({
  screenTitle: { fontSize: 13, fontWeight: '600', letterSpacing: 0.15 },
  hint: { fontSize: 13, lineHeight: 20 },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
    textTransform: 'uppercase' as const,
  },
});
