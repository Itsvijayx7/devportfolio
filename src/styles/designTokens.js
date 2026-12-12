/**
 * DevPortfolio Design System Tokens
 * Inspired by Linear, Vercel, and Apple minimal interfaces.
 */

export const designTokens = {
  colors: {
    dark: {
      canvas: '#09090B',
      surface: '#111115',
      surfaceElevated: '#18181F',
      border: 'rgba(255, 255, 255, 0.08)',
      borderHover: 'rgba(255, 255, 255, 0.16)',
      textPrimary: '#F4F4F5',
      textSecondary: '#A1A1AA',
      textMuted: '#71717A',
      primary: '#6366F1',
      secondary: '#22D3EE',
      success: '#10B981',
      warning: '#F59E0B',
      danger: '#EF4444',
    },
    light: {
      canvas: '#FAFAFA',
      surface: '#FFFFFF',
      surfaceElevated: '#F4F4F5',
      border: 'rgba(9, 9, 11, 0.08)',
      borderHover: 'rgba(9, 9, 11, 0.16)',
      textPrimary: '#09090B',
      textSecondary: '#52525B',
      textMuted: '#71717A',
      primary: '#4F46E5',
      secondary: '#0891B2',
      success: '#059669',
      warning: '#D97706',
      danger: '#DC2626',
    },
  },
  typography: {
    fontSans: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    fontDisplay: '"Plus Jakarta Sans", "Inter", sans-serif',
    fontMono: '"JetBrains Mono", ui-monospace, monospace',
    scale: {
      hero: 'clamp(2.125rem, 4.5vw + 0.75rem, 4.125rem)',
      h2: 'clamp(1.75rem, 2.5vw + 0.75rem, 2.5rem)',
      h3: 'clamp(1.25rem, 1.4vw + 0.5rem, 1.5rem)',
      bodyLg: '1.125rem',
      body: '1rem',
      small: '0.875rem',
      caption: '0.75rem',
    },
  },
  spacing: {
    sectionY: 'clamp(4rem, 8vw, 6.5rem)',
    containerMax: '1200px',
  },
  radius: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.25rem',
    pill: '9999px',
  },
  animation: {
    easeSmooth: [0.22, 1, 0.36, 1],
    durations: {
      fast: 0.18,
      base: 0.35,
      slow: 0.55,
    },
  },
};
