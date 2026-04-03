import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';
import Colors from '@/constants/Colors';

export function getNavigationTheme(scheme: 'light' | 'dark'): Theme {
  const c = Colors[scheme];
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: c.tint,
      background: c.background,
      card: c.surface,
      text: c.text,
      border: c.border,
      notification: c.tint,
    },
  };
}
