/**
 * DevPortfolio Design System Tokens
 * Classical, editorial luxury black & champagne-gold palette.
 */

export const designTokens = {
  colors: {
    dark: {
      canvas: '#090909',
      secondary: '#111111',
      surface: '#171717',
      surfaceElevated: '#1E1D1B',
      border: 'rgba(197, 164, 109, 0.22)',
      borderHover: 'rgba(197, 164, 109, 0.45)',
      textPrimary: '#F5F0E8',
      textSecondary: '#A6A19A',
      textMuted: '#78736C',
      primary: '#C5A46D',
      primaryHover: '#D6B984',
      secondaryAccent: '#9A7D4E',
    },
    light: {
      canvas: '#FAF7F2',
      secondary: '#F2EDE4',
      surface: '#FFFFFF',
      surfaceElevated: '#EFEAE0',
      border: 'rgba(156, 123, 67, 0.22)',
      borderHover: 'rgba(156, 123, 67, 0.45)',
      textPrimary: '#141210',
      textSecondary: '#5B564F',
      textMuted: '#847E75',
      primary: '#9C7B43',
      primaryHover: '#836431',
      secondaryAccent: '#C5A46D',
    },
  },
  typography: {
    fontSans: '"Manrope", -apple-system, BlinkMacSystemFont, sans-serif',
    fontDisplay: '"Playfair Display", Georgia, serif',
    fontMono: '"JetBrains Mono", ui-monospace, monospace',
  },
  animation: {
    easeSmooth: [0.22, 1, 0.36, 1],
    durations: {
      fast: 0.2,
      base: 0.42,
      slow: 0.65,
    },
  },
};
