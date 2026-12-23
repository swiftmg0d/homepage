import { glob, keyframes } from 'goober';
import '@fontsource/epilogue/latin-500.css';
import '@fontsource/epilogue/latin-600.css';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import { motionSafe } from './mixins';
import { ease, fonts, themes } from './tokens';

const themeVars = ({
  page,
  fg,
  accent,
  mark,
  markInk,
}: (typeof themes)[keyof typeof themes]) =>
  `--page: ${page}; --fg: ${fg}; --accent: ${accent}; --mark: ${mark}; --mark-ink: ${markInk};`;

const reveal = keyframes`
  from { clip-path: circle(0 at var(--theme-x) var(--theme-y)); }
  to { clip-path: circle(var(--theme-r) at var(--theme-x) var(--theme-y)); }
`;

export const injectGlobals = () => glob`
  html { ${themeVars(themes.light)} }
  html[data-theme='dark'] { ${themeVars(themes.dark)} }
  *, *::before, *::after { box-sizing: border-box; border: 0 solid; margin: 0; padding: 0; }
  html { line-height: 1.5; -webkit-text-size-adjust: 100%; height: 100%; overscroll-behavior-y: none; }
  html, body { width: 100%; min-height: 100%; }
  body {
    font-family: ${fonts.body};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overscroll-behavior-y: none;
    -webkit-tap-highlight-color: transparent;
  }
  button { font: inherit; color: inherit; background: none; cursor: pointer; text-transform: none; }
  a { color: inherit; text-decoration: none; }
  button, a { touch-action: manipulation; }
  button, nav a { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
  img, svg { display: block; }
  h1, p { font-size: inherit; font-weight: inherit; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

  ::view-transition { pointer-events: none; }
  ${motionSafe} {
    ::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
    html[data-theme='light']::view-transition-new(root) { animation: ${reveal} 500ms ${ease.inOut} both; }
    html[data-theme='dark']::view-transition-old(root) { z-index: 1; animation: ${reveal} 500ms ${ease.inOut} reverse both; }
  }
`;
