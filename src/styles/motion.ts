import { css, keyframes } from 'goober';
import { ease } from './tokens';

const FAINT = 0.01;

const fade = (opacity: number) => keyframes`
  from { opacity: ${opacity}; }
  to { opacity: 1; }
`;
const fadeIn = fade(0);
const from = (transform: string, opacity = 0) => keyframes`
  from { opacity: ${opacity}; transform: ${transform}; }
  to { opacity: 1; transform: none; }
`;
const fadeUp = from('translateY(16px)');
const rise = from('translateY(32px) scale(0.96)', FAINT);
const popIn = from('scale(0.9)');

const animate = (value: string, still = fadeIn) => css`
  animation: ${value};
  @media (prefers-reduced-motion: reduce) {
    animation-name: ${still};
  }
`;

export const motion = {
  pending: css`
    opacity: 0;
  `,
  fadeIn: (delayMs: number) =>
    animate(`${fadeIn} 400ms ${ease.emphasized} ${delayMs}ms both`),
  fadeUp: (delayMs: number) =>
    animate(`${fadeUp} 500ms ${ease.emphasized} ${delayMs}ms both`),
  popIn: (delayMs: number) =>
    animate(`${popIn} 300ms ${ease.emphasized} ${delayMs}ms both`),
  rise: animate(`${rise} 600ms ${ease.emphasized} both`, fade(FAINT)),
};
