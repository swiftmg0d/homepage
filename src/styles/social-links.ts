import { css } from 'goober';
import {
  controlBox,
  glass,
  hover,
  icon14,
  pressable,
  transitions,
  fg,
} from './mixins';
import { ease, radius } from './tokens';

export const bar = css`
  ${glass(fg(10), fg(10))}
  border-radius: calc(${radius.xl} + 0.25rem + 1px);
  ${icon14}
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem;
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -4px rgba(0, 0, 0, 0.1);

  a {
    ${controlBox}
    ${pressable}
    border-radius: ${radius.xl};
    color: ${fg(80)};
    ${transitions(
      `color 200ms ${ease.standard}, background-color 200ms ${ease.standard}`,
      `transform 160ms ${ease.press}`,
    )}
  }
  ${hover} {
    a:hover {
      color: var(--fg);
      background: ${fg(10)};
      transform: translateY(-2px);
    }
    a:active {
      transform: translateY(-2px) scale(0.95);
    }
  }
`;
