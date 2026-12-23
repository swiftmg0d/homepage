import { css } from 'goober';

export const page = css`
  display: grid;
  position: relative;
  isolation: isolate;
  background: var(--page);
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: max(100dvh, 35rem);
  overflow-x: clip;
  padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px)
    env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
`;

export const backdrop = css`
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0;
    height: 18rem;
    background: linear-gradient(
      transparent,
      color-mix(in srgb, var(--page) 50%, transparent) 30%,
      color-mix(in srgb, var(--page) 85%, transparent) 55%,
      var(--page)
    );
  }
`;

export const header = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
`;

export const footer = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1.5rem 1.75rem;
`;
