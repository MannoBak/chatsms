

export type ThemeName = 'light' | 'dark';

export const palettes = {
  light: {
    surface: '#f6f7f9',
    onSurface: '#15181d',
    surfaceRaised: '#ffffff',
    surfaceSunken: '#eceef2',
    line: '#dde1e7',
    lineStrong: '#7a828f',
    ink: '#15181d',
    inkMuted: '#565e6a',
    laterite: '#b4441a',
    onLaterite: '#ffffff',
    lateriteSoft: '#fadccf',
    lateriteInk: '#8f3412',
    bluetooth: '#2e55c7',
    bluetoothSoft: '#e3e9fb',
    lan: '#0b7559',
    lanSoft: '#ddf3eb',
    warning: '#8a4b00',
    accent: '#b4441a',
    onWarning: '#ffffff',
    onAccent: '#ffffff',
    warningSoft: '#e8ecf1',
    danger: '#b3261e',
    onDanger: '#ffffff',
    focus: '#2e55c7',
    scrim: 'rgba(15, 18, 22, 0.52)',
    shadow: '#0f1216',
  },
  dark: {
    surface: '#121417',
    onSurface: '#eef1f5',
    surfaceRaised: '#1b1e23',
    surfaceSunken: '#0c0e10',
    line: '#2f343c',
    lineStrong: '#6f7785',
    ink: '#eef1f5',
    inkMuted: '#a3abb7',
    laterite: '#f0845a',
    onLaterite: '#1b0e07',
    lateriteSoft: '#3a2116',
    lateriteInk: '#f6a582',
    bluetooth: '#8aa6f5',
    bluetoothSoft: '#1c2440',
    lan: '#4fcfa8',
    lanSoft: '#13302a',
    warning: '#f2b84b',
    warningSoft: '#22262d',
    onWarning: '#2a1b00',
    danger: '#ff8a80',
    onDanger: '#2a0705',
    focus: '#8aa6f5',
    accent: '#b4441a',
    onAccent: '#ffffff',
    scrim: 'rgba(0, 0, 0, 0.64)',
    shadow: '#000000',
  },
} as const;

export type Colors = { [K in keyof typeof palettes.light]: string };

export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 24, 6: 32 } as const;

export const radius = { sm: 6, md: 12, lg: 20, pill: 999 } as const;

export const size = {
  tapTarget: 48,
  avatar: 44,
  icon: 20,
  bubbleMax: '78%',
} as const;

export const FONTS_INSTALLED = false;

const f = (installed: string) => (FONTS_INSTALLED ? installed : undefined);

export const fonts = {
  display: f('BricolageGrotesque-Bold'),
  sans: f('AtkinsonHyperlegible-Regular'),
  sansBold: f('AtkinsonHyperlegible-Bold'),
  mono: f('JetBrainsMono-Regular'),
};

export const type = {
  display: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 36,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700' as const,
  },
  screenTitle: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  headline: {
    fontFamily: fonts.sansBold,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700' as const,
  },
  body: {
    fontFamily: fonts.sans,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400' as const,
  },
  bodyBold: {
    fontFamily: fonts.sansBold,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700' as const,
  },
  bodySm: {
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400' as const,
  },
  label: {
    fontFamily: fonts.sansBold,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700' as const,
  },
  caption: {
    fontFamily: fonts.sans,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400' as const,
  },
  overline: {
    fontFamily: fonts.sansBold,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700' as const,
    letterSpacing: 0.6,
    textTransform: 'uppercase' as const,
  },
  mono: {
    fontFamily: fonts.mono,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400' as const,
  },
};
