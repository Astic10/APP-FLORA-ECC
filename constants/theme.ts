// Botanical Archive System — tokens extraídos del diseño Stitch "Flora Médica"
// Estética: Scientific Museum Archive (precisión clínica + estudio botánico)

export const Palette = {
  surface: '#f2f8ff',
  surfaceDim: '#c7d9ea',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#e6f1fb',
  surfaceContainer: '#d9eaf8',
  surfaceContainerHigh: '#cfe1f2',
  surfaceContainerHighest: '#c3d8ec',
  onSurface: '#0a233c',
  onSurfaceVariant: '#3e5670',
  outline: '#6c8299',
  outlineVariant: '#b7c9da',
  primary: '#0049a4',
  onPrimary: '#ffffff',
  primaryContainer: '#0a233c',
  onPrimaryContainer: '#bfe3ff',
  primaryFixed: '#9cc7f0',
  secondary: '#4dd0d1',
  onSecondary: '#0a233c',
  secondaryContainer: '#cff5f5',
  onSecondaryContainer: '#0a5c5c',
  tertiary: '#0a233c',
  onTertiary: '#ffffff',
  tertiaryContainer: '#123a5e',
  background: '#f2f8ff',
  onBackground: '#0a233c',
  slate: '#0a233c',
  hairline: '#e3edf5',
  brown: '#0049a4',
  white: '#ffffff',
  black: '#0a233c',
};

// Compatibilidad con el hook use-theme-color.ts del template de Expo Router.
// La app usa un único tema claro "clínico"; light y dark apuntan a la misma
// paleta para no romper imports existentes del proyecto base.
export const Colors = {
  light: {
    text: Palette.onSurface,
    background: Palette.background,
    tint: Palette.primary,
    icon: Palette.onSurfaceVariant,
    tabIconDefault: Palette.onSurfaceVariant,
    tabIconSelected: Palette.primary,
  },
  dark: {
    text: Palette.onSurface,
    background: Palette.background,
    tint: Palette.primary,
    icon: Palette.onSurfaceVariant,
    tabIconDefault: Palette.onSurfaceVariant,
    tabIconSelected: Palette.primary,
  },
};

export const Fonts = {
  serif: 'EBGaramond_500Medium',
  serifRegular: 'EBGaramond_400Regular',
  serifSemiBold: 'EBGaramond_600SemiBold',
  sans: 'HankenGrotesk_400Regular',
  sansMedium: 'HankenGrotesk_500Medium',
  sansSemiBold: 'HankenGrotesk_600SemiBold',
};

export const Type = {
  displaySpecimen: { fontFamily: Fonts.serif, fontSize: 36, lineHeight: 42, letterSpacing: -0.3 },
  headlineLgMobile: { fontFamily: Fonts.serif, fontSize: 26, lineHeight: 32 },
  headlineMd: { fontFamily: Fonts.serifRegular, fontSize: 22, lineHeight: 28 },
  bodyLg: { fontFamily: Fonts.sans, fontSize: 17, lineHeight: 25 },
  bodyMd: { fontFamily: Fonts.sans, fontSize: 15, lineHeight: 22 },
  labelCaps: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 1.1,
    textTransform: 'uppercase' as const,
  },
  caption: { fontFamily: Fonts.sans, fontSize: 12, lineHeight: 17 },
};

export const Spacing = {
  base: 4,
  xs: 8,
  sm: 12,
  md: 24,
  lg: 40,
  marginMobile: 20,
};

export const Radius = {
  sm: 4,
  DEFAULT: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Shadow = {
  soft: {
    shadowColor: '#0a233c',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 3,
  },
};
