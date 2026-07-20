import { colors } from './colors';

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  pill: 999,
} as const;

export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
} as const;

export const typography = {
  display: { fontSize: 30, fontFamily: fonts.extrabold, lineHeight: 37 },
  title: { fontSize: 24, fontFamily: fonts.bold, lineHeight: 30 },
  heading: { fontSize: 18, fontFamily: fonts.semibold, lineHeight: 24 },
  body: { fontSize: 15, fontFamily: fonts.regular, lineHeight: 22 },
  bodyMedium: { fontSize: 15, fontFamily: fonts.semibold, lineHeight: 22 },
  label: { fontSize: 13, fontFamily: fonts.medium, lineHeight: 18 },
  caption: { fontSize: 12, fontFamily: fonts.regular, lineHeight: 16 },
} as const;

export const gradients = {
  primary: ['#4C7DFF', '#2E5BE6'] as const,
  primaryStrong: ['#5A86FF', '#2247C9'] as const,
  hero: ['#3D6FF2', '#2E5BE6', '#4B33CB'] as const,
  avatar: ['#5A86FF', '#2E5BE6'] as const,
  danger: ['#F4767C', '#E0454C'] as const,
} as const;

export const aurora = [
  { color: '#2E5BE6', cx: '16%', cy: '40%', r: '46%', opacity: 0.22 },
  { color: '#7C4DFF', cx: '96%', cy: '58%', r: '46%', opacity: 0.2 },
  { color: '#22D3EE', cx: '52%', cy: '104%', r: '52%', opacity: 0.12 },
] as const;

export const theme = {
  colors,
  spacing,
  radii,
  typography,
  fonts,
  gradients,
} as const;

export type Theme = typeof theme;
export { colors };
