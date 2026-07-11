// Botanical Archive System — tokens extraídos del diseño Stitch "Flora Médica"
// Estética: Scientific Museum Archive (precisión clínica + estudio botánico)

export const Palette = {
  surface: '#f4faff',
  surfaceDim: '#cbdde7',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#e7f6ff',
  surfaceContainer: '#dff1fb',
  surfaceContainerHigh: '#d9ebf5',
  surfaceContainerHighest: '#d4e5ef',
  onSurface: '#0d1e25',
  onSurfaceVariant: '#40493d',
  outline: '#707a6c',
  outlineVariant: '#bfcaba',
  primary: '#0d631b',
  onPrimary: '#ffffff',
  primaryContainer: '#2e7d32',
  onPrimaryContainer: '#cbffc2',
  primaryFixed: '#a3f69c',
  secondary: '#75584d',
  onSecondary: '#ffffff',
  secondaryContainer: '#fed7ca',
  onSecondaryContainer: '#795c51',
  tertiary: '#734d25',
  onTertiary: '#ffffff',
  tertiaryContainer: '#8f653b',
  background: '#f4faff',
  onBackground: '#0d1e25',
  slate: '#37474f',
  hairline: '#eceff1',
  brown: '#8d6e63',
  white: '#ffffff',
  black: '#0d1e25',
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
    shadowColor: '#37474f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 3,
  },
};
