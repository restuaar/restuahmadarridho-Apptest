export const colors = {
  bg: '#0A0C10',
  surface: '#171B22',
  surfaceElevated: '#1E232D',
  surfaceInput: '#1C212B',

  border: 'rgba(255,255,255,0.08)',
  borderStrong: 'rgba(255,255,255,0.14)',
  hairline: 'rgba(255,255,255,0.06)',

  primary: '#2E5BE6',
  primaryPressed: '#2549BD',
  primarySubtle: 'rgba(46,91,230,0.16)',
  onPrimary: '#FFFFFF',

  textPrimary: '#F4F6FB',
  textSecondary: '#9BA1AD',
  textMuted: '#697080',
  onSubtle: '#9DB4F5',

  danger: '#F0575E',
  dangerSubtle: 'rgba(240,87,94,0.15)',
  success: '#35C08A',
  successSubtle: 'rgba(53,192,138,0.15)',
  warning: '#F3B341',
  warningSubtle: 'rgba(243,179,65,0.15)',
  star: '#F5B544',

  transparent: 'transparent',
  overlay: 'rgba(0,0,0,0.6)',
  skeleton: 'rgba(255,255,255,0.06)',
} as const;

export type AppColors = typeof colors;
