import { css } from 'goober';
import { canopy, hover, overline, transitions } from './mixins';
import { ease, radius } from './tokens';

const RATIO = 342 / 876;

export const stage = css`
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  padding: 0 1.5rem;
`;

export const figure = css`
  grid-area: 1 / 1;
  place-self: center;
  position: relative;
  aspect-ratio: ${RATIO};
  height: min(100%, max(62dvh, 22rem));
  max-width: 100%;

  .photo {
    position: absolute;
    inset: 0;
    filter: drop-shadow(0 25px 25px rgba(0, 0, 0, 0.15));
  }
  img {
    width: 100%;
    height: 100%;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }
`;

export const dot = css`
  position: absolute;
  width: 2rem;
  height: 2rem;
  margin: -1rem 0 0 -1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${radius.full};

  &::before {
    content: '';
    width: 0.75rem;
    height: 0.75rem;
    border-radius: ${radius.full};
    background: var(--mark);
    border: 2px solid var(--mark-ink);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    ${transitions('background 200ms', `transform 200ms ${ease.standard}`)}
  }
  ${hover} {
    &:hover::before {
      transform: scale(1.25);
    }
  }
  &::after {
    ${canopy}
    ${overline}
    content: attr(aria-label);
    position: absolute;
    left: calc(100% - 0.25rem);
    top: 50%;
    transform: translateY(-50%);
    padding: 0.25rem 0.5rem;
    border-radius: ${radius.sm};
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    transition: opacity 150ms ease-out;
  }
  @media (max-width: 30rem) {
    &::after {
      width: max-content;
      max-width: 9rem;
      white-space: normal;
    }
  }
  ${hover} {
    &[aria-expanded='false']:hover::after {
      opacity: 1;
    }
  }
  &[aria-expanded='false']:focus-visible::after {
    opacity: 1;
  }
  &:focus {
    outline: none;
  }
  &:focus-visible::before {
    outline: 2px solid transparent;
    box-shadow:
      0 0 0 2px var(--mark-ink),
      0 0 0 4px var(--mark);
  }
  &:active::before {
    transform: scale(1.25);
  }
  &[aria-expanded='true']::before {
    background: var(--mark-ink);
    border-color: var(--mark);
    transform: scale(1.4);
  }
  &[aria-expanded='true']:active::before {
    transform: scale(1.25);
  }
  ${hover} {
    &[aria-expanded='false']:active::before {
      transform: scale(1.1);
    }
  }
`;
