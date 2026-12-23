import { css } from 'goober';
import {
  bodySm,
  hover,
  narrow,
  overline,
  paperVars,
  pressable,
  transitions,
} from './mixins';
import { ease, fonts, radius } from './tokens';

export const layer = css`
  position: fixed;
  inset: 0;
  z-index: 10;
  pointer-events: none;
`;

export const area = css`
  position: absolute;
  inset: calc(env(safe-area-inset-top, 0px) + 0.75rem)
    calc(env(safe-area-inset-right, 0px) + 0.75rem)
    calc(env(safe-area-inset-bottom, 0px) + 0.75rem)
    calc(env(safe-area-inset-left, 0px) + 0.75rem);
`;

export const note = css`
  ${paperVars}

  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: clamp(9.5rem, 42vw, 15rem);
  overflow-wrap: anywhere;
  padding: 0.75rem 0.875rem 0.8125rem;
  background: var(--surface);
  color: var(--ink);
  border-radius: ${radius.xl};
  box-shadow: var(--shadow);
  pointer-events: auto;
  cursor: grab;
  transition: box-shadow 200ms ease-out;
  user-select: none;
  -webkit-user-select: none;
  -webkit-user-drag: none;
  -webkit-touch-callout: none;

  &[data-measure] {
    visibility: hidden;
    pointer-events: none;
  }
  &[data-wide] {
    width: clamp(15rem, 86vw, 24rem);
    padding: 1rem 1.125rem 1.125rem;
  }
  &:active {
    cursor: grabbing;
    box-shadow: var(--lift);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  ${hover} {
    &:hover {
      box-shadow: var(--lift);
    }
  }

  .label {
    display: block;
    ${overline}
    font-size: 0.6875rem;
    color: var(--muted);
  }
  .title {
    display: block;
    margin-top: 0.25rem;
    padding-right: 1.25rem;
    font: 600 0.9375rem/1.3 ${fonts.body};
    text-wrap: balance;
  }
  &[data-wide] .title {
    font: 600 1.375rem/1.15 ${fonts.display};
    letter-spacing: -0.015em;
  }
  .meta {
    display: block;
    margin-top: 0.25rem;
    color: var(--muted);
    font: 500 0.75rem/1.33 ${fonts.body};
    font-variant-numeric: tabular-nums;
    text-wrap: pretty;
  }
  .points {
    display: grid;
    gap: 0.375rem;
    margin-top: 0.625rem;
    list-style: none;
    ${bodySm}
    text-wrap: pretty;
  }
  .points li {
    position: relative;
    padding-left: 0.875rem;
  }
  .points li::before {
    content: '';
    position: absolute;
    top: 0.5rem;
    left: 0;
    width: 0.3125rem;
    height: 0.3125rem;
    border-radius: ${radius.full};
    background: var(--muted);
  }
  .go {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    width: 0.875rem;
    height: 0.875rem;
    color: var(--muted);
  }
  .go * {
    vector-effect: non-scaling-stroke;
  }
`;

export const putAway = css`
  ${paperVars}
  ${overline}
  font-size: 0.6875rem;
  background: var(--surface);
  color: var(--ink);
  box-shadow: var(--shadow);
  position: absolute;
  top: calc(env(safe-area-inset-top, 0px) + 1.375rem);
  left: calc(50% - 2.625rem);
  width: 5.25rem;
  height: 1.5rem;
  border-radius: ${radius.full};
  pointer-events: auto;
  ${narrow} {
    left: auto;
    right: calc(env(safe-area-inset-right, 0px) + 3.75rem);
  }
  ${pressable}
  ${transitions(
    `box-shadow 200ms ${ease.standard}`,
    `transform 150ms ${ease.standard}`,
  )}
  ${hover} {
    &:hover {
      box-shadow: var(--lift);
    }
  }
`;
