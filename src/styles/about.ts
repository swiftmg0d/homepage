import { css, keyframes } from 'goober';
import {
  bodySm,
  controlBox,
  motionSafe,
  overline,
  paperVars,
  pressable,
} from './mixins';
import { ease, fonts, radius } from './tokens';

const fadeIn = keyframes`from { opacity: 0; }`;

const pressMotion = `
  ${motionSafe} {
    transition: transform 160ms ${ease.press};
  }
`;

export const trigger = css`
  ${controlBox}
  ${pressable}
  ${pressMotion}
  margin-left: -0.5rem;
  border-radius: ${radius.full};
  opacity: 0.85;

  svg {
    width: 1rem;
    height: 1rem;
  }
`;

export const dialog = css`
  ${paperVars}

  margin: auto;
  width: min(24rem, calc(100vw - 2rem));
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--surface);
  color: var(--ink);
  border-radius: ${radius.xl};
  box-shadow: var(--lift);

  &::backdrop {
    background: oklch(0 0 0 / 0.5);
    animation: ${fadeIn} 200ms ${ease.press};
  }

  .card {
    position: relative;
    padding: 1.25rem 1.375rem 1.375rem;
  }
  .label {
    ${overline}
    font-size: 0.6875rem;
    color: var(--muted);
    padding-right: 2rem;
  }
  h2 {
    margin-top: 0.375rem;
    font: 600 1.375rem/1.15 ${fonts.display};
    letter-spacing: -0.015em;
    text-wrap: balance;
  }
  .text {
    margin-top: 0.75rem;
    ${bodySm}
    text-wrap: pretty;
  }
  .close {
    ${controlBox}
    ${pressable}
    ${pressMotion}
    position: absolute;
    top: 0.625rem;
    right: 0.625rem;
    border-radius: ${radius.full};
    color: var(--muted);
  }
  .close svg {
    width: 1rem;
    height: 1rem;
  }
`;
