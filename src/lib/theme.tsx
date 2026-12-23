import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
import { themes } from '../styles/tokens';
import { THEME_ANIMATES } from './dom';

type Mode = 'light' | 'dark';
const KEY = 'theme';

const read = (): Mode | null => {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
};
const system = (): Mode =>
  matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const aim = (from: Element) => {
  const { left, top, width, height } = from.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const r = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  const { style } = document.documentElement;
  style.setProperty('--theme-x', `${x}px`);
  style.setProperty('--theme-y', `${y}px`);
  style.setProperty('--theme-r', `${r}px`);
};

const swapStill = (change: () => void) => {
  const off = document.createElement('style');
  off.textContent = `*:not(${THEME_ANIMATES} > *), *::before, *::after { transition: none !important; }`;
  document.head.append(off);
  flushSync(change);
  void document.body.offsetHeight;
  requestAnimationFrame(() => requestAnimationFrame(() => off.remove()));
};

const Ctx = createContext<{ mode: Mode; toggle: (from: Element) => void }>({
  mode: 'light',
  toggle: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(() => read() ?? system());

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = mode;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', themes[mode].page);
  }, [mode]);

  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (!read()) swapStill(() => setMode(mq.matches ? 'dark' : 'light'));
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const flip = () =>
    setMode((m) => {
      const next: Mode = m === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(KEY, next);
      } catch {
        console.warn('Failed to persist theme preference to localStorage');
      }
      return next;
    });

  const toggle = (from: Element) => {
    if (!document.startViewTransition) return swapStill(flip);
    aim(from);
    document.startViewTransition(() => swapStill(flip));
  };

  return <Ctx.Provider value={{ mode, toggle }}>{children}</Ctx.Provider>;
}
export const useTheme = () => useContext(Ctx);
