import { css } from 'goober';
import { compact, narrow, overline, paperVars, short } from './mixins';
import { fonts, inkRamp, radius, skyRamp } from './tokens';

const hole = 'radial-gradient(circle, var(--muted) 3px, transparent 3.5px)';

const glow = (stops: string[]) =>
  `radial-gradient(70% 220% at 10% 10%, ${stops.join(', ')})`;

export const card = css`
  ${paperVars}
  --band: ${glow(inkRamp)};
  html[data-theme='dark'] & {
    --band: ${glow(skyRamp)};
  }

  position: absolute;
  z-index: 1;
  top: calc(env(safe-area-inset-top, 0px) + 4.5rem);
  right: calc(env(safe-area-inset-right, 0px) + 1.5rem);
  width: 9rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: var(--ink);
  rotate: 3deg;

  .paper {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    background: var(--surface);
    border: 1px solid transparent;
    border-bottom: 0;
    border-radius: ${radius.xl} ${radius.xl} 0 0;
    box-shadow: var(--shadow);
  }

  .band {
    align-self: stretch;
    height: 1.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: ${radius.xl} ${radius.xl} 0 0;
    background: var(--band);
  }
  .event {
    color: var(--surface);
    ${overline}
    letter-spacing: 0.2em;
  }
  .face {
    position: relative;
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0.5rem 0.25rem;
  }
  .face::before {
    content: '';
    position: absolute;
    inset: 0.375rem;
    pointer-events: none;
    background:
      ${hole} left top / 0.375rem 0.375rem no-repeat,
      ${hole} right top / 0.375rem 0.375rem no-repeat,
      ${hole} left bottom / 0.375rem 0.375rem no-repeat,
      ${hole} right bottom / 0.375rem 0.375rem no-repeat;
  }
  .number {
    font: 600 2.75rem/1 ${fonts.display};
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }
  .name {
    margin-top: 0.25rem;
    font: 600 0.8125rem/1.25 ${fonts.display};
    letter-spacing: 0.2em;
    text-transform: uppercase;
  }
  .line {
    color: var(--muted);
    font: 500 0.75rem/1.4 ${fonts.body};
  }

  ${compact} {
    width: 5rem;
    .band {
      height: 1.25rem;
    }
    .event {
      font-size: 0.5625rem;
      letter-spacing: 0.12em;
    }
    .face {
      padding: 0.375rem 0.25rem;
    }
    .face::before {
      inset: 0.25rem;
    }
    .number {
      font-size: 1.25rem;
    }
    .name {
      margin-top: 0.125rem;
      font-size: 0.5625rem;
      letter-spacing: 0.08em;
    }
    .line {
      display: none;
    }
  }
  ${narrow} {
    right: calc(env(safe-area-inset-right, 0px) + 0.5rem);
  }
  ${short} {
    width: 5.25rem;
    .band {
      height: 0.625rem;
    }
    .face {
      padding: 0.125rem;
    }
    .face::before,
    .event,
    .name {
      display: none;
    }
  }
`;
