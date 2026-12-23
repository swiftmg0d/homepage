import { colors, fonts, radius } from './tokens';

export const finePointer = '(hover: hover) and (pointer: fine)';
export const hover = `@media ${finePointer}`;
export const motionSafe = '@media (prefers-reduced-motion: no-preference)';

export const narrowQuery = '(max-width: 40rem)';
const shortQuery = '(max-height: 30rem)';
export const narrow = `@media ${narrowQuery}`;
export const short = `@media ${shortQuery}`;
export const compact = `${narrow}, ${shortQuery}`;

export const transitions = (always: string, movement: string) => `
  transition: ${always};
  ${motionSafe} {
    transition: ${always}, ${movement};
  }
`;

export const fg = (percent: number) =>
  `color-mix(in srgb, var(--fg) ${percent}%, transparent)`;

export const glass = (background: string, border: string) => `
  background: ${background};
  border: 1px solid ${border};
  border-radius: ${radius.xl};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
`;

export const pressable = `
  &:active {
    transform: scale(0.95);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`;

export const controlBox = `
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
`;

export const icon14 = `
  svg {
    width: 0.875rem;
    height: 0.875rem;
  }
`;

export const canopy = `
  background: var(--mark);
  color: var(--mark-ink);
  border: 1px solid color-mix(in srgb, var(--mark-ink) 18%, transparent);
`;

export const overline = `
  font: 600 0.75rem/1.33 ${fonts.body};
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const bodySm = `
  font: 400 0.875rem/1.43 ${fonts.body};
`;

export const paperVars = `
  --surface: ${colors.azureMist};
  --ink: ${colors.deepSlate};
  --muted: #4a5d7a;
  --shadow:
    0 0 0 1px oklch(0 0 0 / 0.06), 0 1px 2px -1px oklch(0 0 0 / 0.08),
    0 12px 28px -10px oklch(0 0 0 / 0.3);
  --lift:
    0 0 0 1px oklch(0 0 0 / 0.06), 0 2px 4px -1px oklch(0 0 0 / 0.08),
    0 28px 48px -12px oklch(0 0 0 / 0.4);

  html[data-theme='dark'] & {
    --surface: #131b2c;
    --ink: ${colors.azureMist};
    --muted: #a9b8cf;
    --shadow:
      0 0 0 1px oklch(1 0 0 / 0.1), 0 12px 28px -10px oklch(0 0 0 / 0.7);
    --lift: 0 0 0 1px oklch(1 0 0 / 0.16), 0 28px 48px -12px oklch(0 0 0 / 0.8);
  }
`;
