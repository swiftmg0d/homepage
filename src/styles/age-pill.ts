import { css } from 'goober';
import { glass, hover, pressable, transitions, fg } from './mixins';
import { ease, fonts } from './tokens';

export const pill = css`
  ${glass(fg(10), fg(15))}
  ${pressable}
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  overflow: hidden;
  padding: 0.125rem 0.5rem;
  color: ${fg(90)};
  font: 500 0.75rem/1.5 ${fonts.display};
  letter-spacing: 0.15em;
  text-transform: uppercase;
  ${transitions(
    `background-color 200ms ${ease.standard}`,
    `transform 150ms ${ease.standard}`,
  )}

  ${hover} {
    &:hover {
      background: ${fg(15)};
    }
  }
  .lbl {
    font: 600 0.75rem/1.5 ${fonts.body};
    letter-spacing: 0.05em;
    color: ${fg(80)};
  }
  .num {
    font-family: ${fonts.mono};
    font-weight: 500;
    letter-spacing: normal;
    color: var(--fg);
    font-variant-numeric: tabular-nums;
  }
`;
