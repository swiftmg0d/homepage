import { css, keyframes } from 'goober';
import { compact, hover, motionSafe, overline } from './mixins';
import { ease, radius } from './tokens';

const tear = [
  [0, 2],
  [4, 0.5],
  [7, 3],
  [12, 1.2],
  [15, 3.6],
  [19, 1.8],
  [24, 2.8],
  [27, 0.3],
  [31, 2.2],
  [36, 3.8],
  [39, 1],
  [44, 2.6],
  [48, 0.6],
  [52, 3.2],
  [55, 1.5],
  [60, 3.9],
  [64, 0.8],
  [68, 2.4],
  [72, 0.2],
  [76, 3.4],
  [80, 1.6],
  [84, 3],
  [88, 0.4],
  [92, 2.7],
  [96, 1.1],
  [100, 2.5],
];
const teethAbove = `polygon(0 0, 100% 0, ${[...tear]
  .reverse()
  .map(([x, y]) => `${x}% ${y}px`)
  .join(', ')})`;
const teethBelow = `polygon(${tear
  .map(([x, y]) => `${x}% ${y - 0.5}px`)
  .join(', ')}, 100% 100%, 0 100%)`;

export const GIVE = [
  [0, 0],
  [0.2, 0.08],
  [0.28, 0.34],
  [0.5, 0.42],
  [0.58, 0.66],
  [0.8, 0.72],
  [0.86, 0.94],
  [1, 1],
] as const;

const rip = keyframes`${GIVE.map(
  ([pull, give]) => `${pull * 100}% { rotate: calc(var(--turn) * ${give}); }`,
).join('')}`;
const fall = keyframes`
  55% { opacity: 1; }
  to {
    translate: calc(var(--side) * -14px) 120px;
    rotate: calc(var(--side) * -22deg);
    opacity: 0;
  }
`;
const fleck = keyframes`
  50% { opacity: 1; }
  to { translate: var(--x) var(--y); rotate: var(--spin); opacity: 0; }
`;
const fade = keyframes`to { opacity: 0; }`;
const appear = keyframes`from { opacity: 0; }`;

const RIP = '0.3s';
const gravity = 'cubic-bezier(0.5, 0, 0.9, 0.6)';
const reducedMotion = '@media (prefers-reduced-motion: reduce)';

export const stub = css`
  position: relative;
  display: block;
  align-self: stretch;
  height: 2.75rem;
  border-radius: 0 0 ${radius.xl} ${radius.xl};
  color: var(--ink);
  ${overline}
  letter-spacing: 0.02em;
  line-height: 1.3;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-user-drag: none;
  -webkit-touch-callout: none;

  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 4px;
    background: var(--surface);
    clip-path: ${teethAbove};
  }

  .again,
  .fall,
  .tag,
  .sheet {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .again {
    inset: 0.375rem 0.25rem auto;
    padding: 0.25rem;
    background: var(--surface);
    color: var(--muted);
    border-radius: ${radius.xl};
    box-shadow: var(--shadow);
    animation: ${appear} 200ms ease 450ms backwards;
  }
  .fall,
  .tag {
    border-radius: inherit;
  }
  .tag {
    filter: drop-shadow(0 0 1px oklch(0 0 0 / 0.14))
      drop-shadow(0 8px 10px oklch(0 0 0 / 0.22));
  }
  &:active {
    cursor: grabbing;
  }
  &[data-torn] {
    cursor: pointer;
    touch-action: manipulation;
  }
  &[data-torn] .fall {
    pointer-events: none;
  }
  .sheet {
    background: var(--surface);
    border-radius: inherit;
    padding: 0 0.125rem;
    text-wrap: balance;
    clip-path: ${teethBelow};
  }
  .perforation {
    position: absolute;
    top: 1px;
    left: 0;
    right: 0;
    border-top: 2px dashed color-mix(in srgb, var(--muted) 55%, transparent);
    pointer-events: none;
  }
  .fleck {
    position: absolute;
    top: 0;
    opacity: 0;
    width: 4px;
    height: 3px;
    background: var(--surface);
    clip-path: polygon(0 20%, 70% 0, 100% 80%, 30% 100%);
    pointer-events: none;
  }
  .sheet::after {
    content: '';
    width: 65%;
    height: 0.5rem;
    margin-top: 0.1875rem;
    background: repeating-linear-gradient(
      90deg,
      currentColor 0 2px,
      transparent 2px 4px,
      currentColor 4px 5px,
      transparent 5px 8px,
      currentColor 8px 11px,
      transparent 11px 13px
    );
    opacity: 0.7;
  }

  ${compact} {
    height: 2.5rem;
    font-size: 0.5625rem;
    .sheet::after {
      display: none;
    }
  }
  .perforation {
    opacity: calc(1 - var(--give) / 0.3);
  }
  &[data-torn] .perforation {
    opacity: 0;
    transition: opacity 90ms;
  }
  ${motionSafe} {
    .tag {
      transform-origin: var(--hinge) 0;
      rotate: calc(var(--turn) * var(--give));
      transition:
        translate 150ms ${ease.out},
        rotate 400ms cubic-bezier(0.3, 1.4, 0.6, 1);
    }
    &[data-held] .tag {
      transition: translate 150ms ${ease.out};
    }
    &[data-torn] .tag {
      animation: ${rip} ${RIP} linear calc(var(--from) * -${RIP}) both;
    }
    &[data-torn] .fall {
      animation: ${fall} 0.6s ${gravity} calc((1 - var(--from)) * ${RIP})
        forwards;
    }
    .fleck {
      animation: ${fleck} 0.55s ${gravity}
        calc((1 - var(--from)) * ${RIP} * var(--along));
    }
    &:active .tag {
      translate: 0 1.5px;
    }
  }
  ${reducedMotion} {
    &[data-torn] .fall {
      animation: ${fade} 0.2s forwards;
    }
    .again {
      animation-delay: 0s;
    }
  }
  ${hover} {
    &:hover .sheet {
      background: color-mix(in srgb, var(--ink) 7%, var(--surface));
    }
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -4px;
  }
`;
