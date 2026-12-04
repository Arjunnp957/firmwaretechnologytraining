/**
 * Centralized design tokens and reusable React inline style objects.
 * Dynamic :hover, :focus-visible, keyframes, and @media breakpoints live in src/index.css.
 */

export const colors = {
  primary: '#2563eb',
  primaryHover: '#1d4ed8',
  primarySoft: '#eff6ff',
  primarySoftHover: '#dbeafe',

  navy: '#1e3a5f',
  navyDark: '#152943',
  navyBorder: '#2a4b75',

  cta: '#ea580c',
  ctaHover: '#c2410c',
  ctaSoft: '#fff7ed',

  whatsapp: '#059669',
  whatsappHover: '#047857',
  whatsappSoft: '#ecfdf5',

  canvas: '#f8fafc',
  surface: '#ffffff',
  ink: '#0f172a',
  secondary: '#475569',
  muted: '#64748b',
  border: '#e2e8f0',
  borderStrong: '#cbd5e1',

  lightBlue: '#eaf4ff',
  skyBlue: '#60a5fa',
  slate200: '#e2e8f0',
  slate300: '#cbd5e1',
  slate400: '#94a3b8',
  emerald200: '#a7f3d0',
  emerald300: '#6ee7b7',
  amber500: '#f59e0b',
  red500: '#ef4444',
  red600: '#dc2626',
  white: '#ffffff',
}

export const fonts = {
  sans: '"Inter Variable", "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  heading:
    '"Plus Jakarta Sans", "Inter Variable", "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
}

export const radii = {
  control: '0.75rem',
  card: '1rem',
}

export const shadows = {
  xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  xxl: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  card: '0 1px 2px 0 rgb(15 23 42 / 0.04), 0 1px 3px 0 rgb(15 23 42 / 0.03)',
  cardHover: '0 12px 24px -8px rgb(15 23 42 / 0.08), 0 4px 10px -4px rgb(15 23 42 / 0.04)',
  elevated: '0 18px 36px -12px rgb(15 23 42 / 0.12)',
}

export const sharedStyles = {
  eyebrow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.375rem',
    fontFamily: fonts.heading,
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: colors.primary,
  },
  monoLabel: {
    fontFamily: fonts.mono,
    fontSize: '0.75rem',
    fontWeight: 500,
    letterSpacing: '0.02em',
  },
  surfaceCard: {
    backgroundColor: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: radii.card,
    boxShadow: shadows.card,
  },
  iconWell: {
    display: 'flex',
    height: '2.5rem',
    width: '2.5rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.75rem',
    backgroundColor: colors.primarySoft,
    color: colors.primary,
  },
  iconWellSm: {
    display: 'flex',
    height: '2.25rem',
    width: '2.25rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.75rem',
    backgroundColor: colors.primarySoft,
    color: colors.primary,
  },
  btnPrimary: {
    '--ui-bg': colors.primary,
    '--ui-bg-hover': colors.primaryHover,
    '--ui-color': colors.white,
    '--ui-color-hover': colors.white,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    '--ui-shadow': '0 1px 2px 0 rgb(37 99 235 / 0.2)',
    '--ui-shadow-hover': '0 6px 16px -4px rgb(37 99 235 / 0.32)',
  },
  btnSecondary: {
    '--ui-bg': colors.surface,
    '--ui-bg-hover': colors.canvas,
    '--ui-color': colors.ink,
    '--ui-color-hover': colors.ink,
    '--ui-border': colors.border,
    '--ui-border-hover': colors.borderStrong,
    '--ui-shadow': '0 1px 2px 0 rgb(15 23 42 / 0.04)',
    '--ui-shadow-hover': '0 1px 2px 0 rgb(15 23 42 / 0.04)',
  },
  btnWhatsapp: {
    '--ui-bg': colors.whatsapp,
    '--ui-bg-hover': colors.whatsappHover,
    '--ui-color': colors.white,
    '--ui-color-hover': colors.white,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    '--ui-shadow': '0 1px 2px 0 rgb(5 150 105 / 0.2)',
    '--ui-shadow-hover': '0 6px 16px -4px rgb(5 150 105 / 0.3)',
  },
  btnSecondaryWhatsapp: {
    '--ui-bg': colors.surface,
    '--ui-bg-hover': colors.whatsappSoft,
    '--ui-color': colors.whatsapp,
    '--ui-color-hover': colors.whatsapp,
    '--ui-border': colors.border,
    '--ui-border-hover': 'rgb(5 150 105 / 0.4)',
    '--ui-shadow': '0 1px 2px 0 rgb(15 23 42 / 0.04)',
    '--ui-shadow-hover': '0 1px 2px 0 rgb(15 23 42 / 0.04)',
  },
  btnOnDarkWhite: {
    '--ui-bg': colors.white,
    '--ui-bg-hover': colors.primarySoft,
    '--ui-color': colors.ink,
    '--ui-color-hover': colors.ink,
    '--ui-border': 'transparent',
    '--ui-border-hover': 'transparent',
    '--ui-shadow': shadows.sm,
    '--ui-shadow-hover': shadows.sm,
  },
  btnOnDarkGhost: {
    '--ui-bg': 'rgb(255 255 255 / 0.1)',
    '--ui-bg-hover': 'rgb(255 255 255 / 0.2)',
    '--ui-color': colors.white,
    '--ui-color-hover': colors.white,
    '--ui-border': 'rgb(255 255 255 / 0.3)',
    '--ui-border-hover': 'rgb(255 255 255 / 0.3)',
    '--ui-shadow': 'none',
    '--ui-shadow-hover': 'none',
  },
  darkBannerCard: {
    borderRadius: '1rem',
    backgroundColor: colors.navy,
    color: colors.white,
    border: `1px solid ${colors.navyBorder}`,
    boxShadow: shadows.elevated,
  },
}
