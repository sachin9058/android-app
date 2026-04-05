// Design Tokens — AuraChat

export const FONTS = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const FONT_SIZES = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 30,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 5,
  },
  lg: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 10,
  },
};

export const DARK_THEME = {
  mode: 'dark',
  // Backgrounds
  background: '#0A0E1A',
  surface: '#141828',
  surfaceAlt: '#1C2135',
  card: '#1A1F35',
  cardAlt: '#0F1425',
  // Borders
  border: '#252A42',
  borderSubtle: '#1C2135',
  // Text
  text: '#FFFFFF',
  textSecondary: '#A0A8C0',
  textMuted: '#5A6280',
  textInverse: '#0A0E1A',
  // Accents
  primary: '#6C63FF',
  primaryDark: '#5046E5',
  primaryLight: '#8F88FF',
  accent: '#00D4FF',
  accentAlt: '#FF6B9D',
  success: '#00C48C',
  warning: '#FFB800',
  error: '#FF4D6A',
  // Chat bubbles
  bubbleSent: '#6C63FF',
  bubbleSentGrad: ['#6C63FF', '#8F5FF6'],
  bubbleReceived: '#1C2135',
  bubbleAI: '#0A2A3A',
  bubbleAIBorder: '#00D4FF',
  // Input
  inputBackground: '#141828',
  inputBorder: '#252A42',
  inputPlaceholder: '#5A6280',
  // Overlays
  overlay: 'rgba(0, 0, 0, 0.6)',
  glassBg: 'rgba(20, 24, 40, 0.85)',
  glassBlur: 20,
};

export const LIGHT_THEME = {
  mode: 'light',
  // Backgrounds
  background: '#F0F2F8',
  surface: '#FFFFFF',
  surfaceAlt: '#F7F8FC',
  card: '#FFFFFF',
  cardAlt: '#F0F2F8',
  // Borders
  border: '#E0E4F0',
  borderSubtle: '#EEF0F8',
  // Text
  text: '#0A0E1A',
  textSecondary: '#5A6280',
  textMuted: '#A0A8C0',
  textInverse: '#FFFFFF',
  // Accents
  primary: '#6C63FF',
  primaryDark: '#5046E5',
  primaryLight: '#8F88FF',
  accent: '#0096CC',
  accentAlt: '#FF4B8A',
  success: '#00A878',
  warning: '#E5A400',
  error: '#E0003C',
  // Chat bubbles
  bubbleSent: '#6C63FF',
  bubbleSentGrad: ['#6C63FF', '#8F5FF6'],
  bubbleReceived: '#FFFFFF',
  bubbleAI: '#EEF9FF',
  bubbleAIBorder: '#0096CC',
  // Input
  inputBackground: '#FFFFFF',
  inputBorder: '#E0E4F0',
  inputPlaceholder: '#A0A8C0',
  // Overlays
  overlay: 'rgba(0, 0, 0, 0.4)',
  glassBg: 'rgba(255, 255, 255, 0.85)',
  glassBlur: 20,
};
