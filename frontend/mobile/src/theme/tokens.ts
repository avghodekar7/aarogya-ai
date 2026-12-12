import { Platform } from 'react-native';

export const BRAND_TAGLINE = 'Move with awareness. Live in balance.';

export const Colors = {
  // Primary & secondary brand colours
  forestGreen: '#244B3C',
  deepGreen: '#19372D',
  sage: '#91A88B',
  sageSoft: '#E9F0EA',
  paleSage: '#E9F0EA',

  // Backgrounds & warm surfaces
  warmAlabaster: '#F7F2EA',
  warmIvory: '#F7F2EA',
  warmSand: '#F2E9DB',
  sidebarSurface: '#EFE7DA',
  creamSurface: '#FBF8F3',
  surfaceInput: '#FFFDFC',
  white: '#FFFFFF',
  whiteTranslucent: 'rgba(255, 255, 255, 0.78)',

  // Supporting & accent colours
  terracotta: '#C47D5A',
  terracottaAccessible: '#9F5C3D',
  apricotPeach: '#E8B89E',
  peachSoft: '#F7E7DD',
  peachHover: '#F0D7C8',
  mutedGold: '#D5B77A',
  goldSoft: '#F6EEDB',
  dustyRose: '#B87D82',
  roseAccessible: '#8C565B',
  roseSoft: '#F5EAEB',
  mistLavender: '#A59BC2',
  lavenderAccessible: '#5B5178',
  lavenderSoft: '#EFEBF5',
  aqua: '#7CB3BF',
  aquaAccessible: '#246473',
  aquaSoft: '#E8F4F6',

  // Primary & secondary typography
  deepCharcoal: '#262B27',
  warmUmber: '#5D5E57',
  textPrimary: '#262B27',
  textSecondary: '#5D5E57',
  textMuted: '#68675F',

  // Borders & dividers
  borderSubtle: '#E1D6C4',
  borderHover: '#C8B89F',
  borderFocus: '#244B3C',
  dividerHairline: 'rgba(36, 75, 60, 0.08)',
  dividerStrong: 'rgba(36, 75, 60, 0.12)',

  // Semantic status & feedback
  error: '#B54B3C',
  errorSurface: '#F9ECE9',
  errorBorder: 'rgba(181, 75, 60, 0.24)',
  infoSurface: '#E9F0EA',
  infoBorder: 'rgba(36, 75, 60, 0.18)',
  logoutHoverSurface: 'rgba(196, 125, 90, 0.12)',

  // Photography scrim gradients
  gradientTop: 'rgba(25, 55, 45, 0.56)',
  gradientMidLight: 'rgba(25, 55, 45, 0.06)',
  gradientMidWarm: 'rgba(25, 55, 45, 0.24)',
  gradientBottom: 'rgba(25, 55, 45, 0.80)',
} as const;

export const ModuleThemes = {
  home: {
    primary: Colors.forestGreen,
    background: Colors.warmAlabaster,
    surface: Colors.warmSand,
    accent: Colors.apricotPeach,
    accentSoft: Colors.peachSoft,
    accentAccessible: Colors.terracottaAccessible,
    text: Colors.deepCharcoal,
    textSecondary: Colors.warmUmber,
  },
  yoga: {
    primary: Colors.forestGreen,
    background: Colors.warmAlabaster,
    surface: Colors.sageSoft,
    support: Colors.sage,
    accent: Colors.mutedGold,
    accentSoft: Colors.goldSoft,
    text: Colors.deepCharcoal,
    textSecondary: Colors.warmUmber,
  },
  wellness: {
    primary: Colors.terracottaAccessible,
    primaryDecorative: Colors.terracotta,
    background: Colors.warmAlabaster,
    surface: Colors.peachSoft,
    accent: Colors.apricotPeach,
    support: Colors.dustyRose,
    supportAccessible: Colors.roseAccessible,
    supportSoft: Colors.roseSoft,
    text: Colors.deepCharcoal,
    textSecondary: Colors.warmUmber,
  },
  progress: {
    primary: Colors.forestGreen,
    background: Colors.warmAlabaster,
    surface: Colors.warmSand,
    accent: Colors.mutedGold,
    accentSoft: Colors.goldSoft,
    text: Colors.deepCharcoal,
    textSecondary: Colors.warmUmber,
  },
  mindfulness: {
    primary: Colors.lavenderAccessible,
    primaryDecorative: Colors.mistLavender,
    background: Colors.warmAlabaster,
    surface: Colors.lavenderSoft,
    cream: Colors.creamSurface,
    accent: Colors.sage,
    accentSoft: Colors.sageSoft,
    text: Colors.deepCharcoal,
    textSecondary: Colors.warmUmber,
  },
} as const;

export const FontFamilies = {
  headingRegular: 'Sora_400Regular',
  headingMedium: 'Sora_500Medium',
  headingSemiBold: 'Sora_600SemiBold',
  headingBold: 'Sora_700Bold',
  headingExtraBold: 'Sora_800ExtraBold',
  bodyRegular: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  bodySemiBold: 'DMSans_600SemiBold',
  bodyBold: 'DMSans_700Bold',
  editorialRegular: 'CormorantGaramond_400Regular',
  editorialMedium: 'CormorantGaramond_500Medium',
  editorialSemiBold: 'CormorantGaramond_600SemiBold',
  editorialItalic: 'CormorantGaramond_400Regular_Italic',
  editorialSemiBoldItalic: 'CormorantGaramond_600SemiBold_Italic',
} as const;

export const Typography = {
  display: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -0.9,
  },
  h1: {
    fontFamily: FontFamilies.headingBold,
    fontSize: 28,
    lineHeight: 35,
    letterSpacing: -0.6,
  },
  h2: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 22,
    lineHeight: 29,
    letterSpacing: -0.35,
  },
  heroTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 24,
    lineHeight: 31,
    letterSpacing: -0.4,
  },
  cardTitle: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 18,
    lineHeight: 25,
    letterSpacing: -0.25,
  },
  editorialAccent: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: 0.1,
  },
  editorialQuote: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: 0.1,
  },
  body: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 16,
    lineHeight: 24,
  },
  bodySmall: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14.5,
    lineHeight: 21,
  },
  label: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 14,
    lineHeight: 19,
  },
  input: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 16,
    lineHeight: 22,
  },
  button: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.2,
  },
  caption: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.35,
  },
} as const;

export const DashboardTypography = {
  mainGreetingDesktop: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 40,
    lineHeight: 48,
    letterSpacing: -0.65,
  },
  mainGreetingTablet: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 34,
    lineHeight: 41,
    letterSpacing: -0.5,
  },
  mainGreetingMobile: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 30,
    lineHeight: 37,
    letterSpacing: -0.45,
  },
  sectionHeadingDesktop: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 25,
    lineHeight: 32,
    letterSpacing: -0.4,
  },
  sectionHeadingMobile: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.35,
  },
  cardHeading: {
    fontFamily: FontFamilies.headingSemiBold,
    fontSize: 19,
    lineHeight: 25,
    letterSpacing: -0.25,
  },
  cardSubheading: {
    fontFamily: FontFamilies.headingMedium,
    fontSize: 17,
    lineHeight: 23,
    letterSpacing: -0.15,
  },
  body: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 16,
    lineHeight: 24,
  },
  bodyCompact: {
    fontFamily: FontFamilies.bodyRegular,
    fontSize: 14.5,
    lineHeight: 21,
  },
  navigation: {
    fontFamily: FontFamilies.bodyMedium,
    fontSize: 15,
    lineHeight: 20,
  },
  eyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 0.9,
  },
  eyebrowCompact: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 10.5,
    lineHeight: 14,
    letterSpacing: 0.75,
  },
  button: {
    fontFamily: FontFamilies.bodyBold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  editorialQuote: {
    fontFamily: FontFamilies.editorialItalic,
    fontSize: 23,
    lineHeight: 29,
  },
  editorialQuoteOverlay: {
    fontFamily: FontFamilies.editorialSemiBoldItalic,
    fontSize: 21,
    lineHeight: 26,
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 44,
} as const;

export const Radii = {
  sm: 10,
  input: 14,
  button: 14,
  card: 20,
  hero: 22,
  pill: 999,
} as const;

export const Shadows = {
  subtle: Platform.select({
    ios: {
      shadowColor: '#19372D',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.06,
      shadowRadius: 16,
    },
    android: {
      elevation: 2,
    },
    web: {
      boxShadow: '0px 8px 24px rgba(25, 55, 45, 0.06)',
    },
  }),
  button: Platform.select({
    ios: {
      shadowColor: '#19372D',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.14,
      shadowRadius: 10,
    },
    android: {
      elevation: 3,
    },
    web: {
      boxShadow: '0px 6px 16px rgba(36, 75, 60, 0.18)',
    },
  }),
} as const;

export const Breakpoints = {
  tablet: 640,
  desktop: 1024,
} as const;
