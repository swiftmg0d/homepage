import { themeAnimates } from '../lib/dom';
import { useTheme } from '../lib/theme';
import { button, icons } from '../styles/theme-toggle';
import { Moon, Sun } from './icons';

export function ThemeToggle() {
  const { mode, toggle } = useTheme();
  return (
    <button
      type='button'
      className={button}
      aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} theme`}
      onClick={(e) => toggle(e.currentTarget)}
    >
      <div className={icons} data-dark={mode === 'dark'} {...themeAnimates}>
        <Sun className='sun' />
        <Moon className='moon' />
      </div>
    </button>
  );
}
