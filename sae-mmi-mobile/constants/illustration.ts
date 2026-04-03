import type { ImageSourcePropType } from 'react-native';

const PLACEHOLDER_SAE = require('@/assets/images/placeholder-sae.png') as number;

export function isDefaultIllustrationUri(uri: string): boolean {
  const u = uri.trim().toLowerCase();
  if (!u) return true;
  return u.includes('picsum.photos');
}

export function illustrationSource(uri: string): ImageSourcePropType {
  if (isDefaultIllustrationUri(uri)) return PLACEHOLDER_SAE;
  return { uri: uri.trim() };
}
