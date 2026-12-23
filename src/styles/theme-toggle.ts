import { css } from 'goober';
import {
  controlBox,
  glass,
  icon14,
  motionSafe,
  pressable,
  transitions,
  fg,
} from './mixins';
import { colors, ease } from './tokens';

export const button = css`
  ${controlBox}
  ${glass(fg(10), fg(10))}
  ${pressable}
  box-shadow: rgba(0, 0, 0, 0.1) 0 1px 3px;
  ${motionSafe} {
    transition: transform 150ms ${ease.out};
  }
`;

export const icons = css`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
  color: var(--fg);
  ${icon14}

  svg {
    ${transitions(
      `opacity 300ms ${ease.swap}`,
      `transform 300ms ${ease.swap}, filter 300ms ${ease.swap}`,
    )}
  }
  .moon {
    position: absolute;
    inset: 0;
    margin: auto;
    color: ${colors.powderBlue};
    transform: scale(0.25);
    filter: blur(4px);
    opacity: 0;
  }
  &[data-dark='true'] .sun {
    transform: scale(0.25);
    filter: blur(4px);
    opacity: 0;
  }
  &[data-dark='true'] .moon {
    transform: none;
    filter: none;
    opacity: 1;
  }
`;
