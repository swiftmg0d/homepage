import { css } from 'goober';
import { hover, motionSafe, fg } from './mixins';
import { ease, fonts } from './tokens';

export const block = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  h1 {
    color: var(--fg);
    font: 600 1.125rem/1.25 ${fonts.display};
    letter-spacing: 0.2em;
    text-transform: uppercase;
    filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.05));
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.25rem;
  }
  .role {
    color: ${fg(70)};
    font: 500 0.75rem/1.5 ${fonts.body};
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }
  .role button {
    position: relative;
    letter-spacing: inherit;
    text-transform: inherit;
    transition: color 200ms ${ease.standard};
  }
  .role button span {
    display: block;
    transition:
      opacity 200ms ${ease.swap},
      filter 200ms ${ease.swap},
      visibility 200ms;
  }
  .role button .off {
    position: absolute;
    top: 0;
    left: 50%;
    translate: -50%;
    white-space: nowrap;
    opacity: 0;
    filter: blur(2px);
    visibility: hidden;
  }
  .role a {
    position: relative;
    transition: color 200ms ${ease.standard};
  }
  .role a::before,
  .role a::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -2px;
    width: 100%;
    height: 1px;
    background: currentColor;
  }
  .role a::before {
    opacity: 0.5;
  }
  .role a::after {
    transform: scaleX(0);
    transform-origin: right;
  }
  ${motionSafe} {
    .role a::after {
      transition: transform 200ms ${ease.standard};
    }
  }
  ${hover} {
    .role button:hover,
    .role a:hover {
      color: var(--fg);
    }
    .role a:hover::after {
      transform: scaleX(1);
      transform-origin: left;
    }
  }
  .role button:active,
  .role a:active {
    opacity: 0.6;
  }
  .sep {
    color: ${fg(30)};
    font-size: 0.75rem;
    font-weight: 500;
  }
`;
