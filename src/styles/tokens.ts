export const colors = {
  azureMist: '#ebf4f5',
  aliceBlue: '#e2ecf2',
  aliceBlue2: '#d9e5ee',
  paleSky: '#d0ddeb',
  paleSky2: '#c7d5e7',
  paleSky3: '#becee4',
  powderBlue: '#b5c6e0',
  deepSlate: '#1d2c44',
  slate: '#2f4a73',
  night: '#060a14',
} as const;

export const skyRamp = [
  colors.azureMist,
  colors.aliceBlue,
  colors.aliceBlue2,
  colors.paleSky,
  colors.paleSky2,
  colors.paleSky3,
  colors.powderBlue,
];

export const inkRamp = [
  colors.deepSlate,
  '#20314b',
  '#253756',
  '#283c5d',
  '#2c4368',
  '#2f486f',
  '#344f79',
];

export const themes = {
  light: {
    page: colors.aliceBlue2,
    fg: colors.deepSlate,
    accent: colors.deepSlate,
    mark: colors.deepSlate,
    markInk: colors.azureMist,
  },
  dark: {
    page: colors.night,
    fg: '#ffffff',
    accent: colors.paleSky,
    mark: colors.slate,
    markInk: colors.azureMist,
  },
} as const;

export const fonts = {
  display: "'Epilogue', sans-serif",
  body: "'Plus Jakarta Sans', sans-serif",
  mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
} as const;

export const ease = {
  standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
  out: 'cubic-bezier(0, 0, 0.2, 1)',
  inOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
  emphasized: 'cubic-bezier(0.22, 1, 0.36, 1)',
  swap: 'cubic-bezier(0.2, 0, 0, 1)',
  press: 'cubic-bezier(0.23, 1, 0.32, 1)',
} as const;

export const radius = {
  sm: '0.25rem',
  xl: '0.75rem',
  full: '9999px',
} as const;
