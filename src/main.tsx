import { createRoot } from 'react-dom/client';
import { Hero } from './components/Hero';
import { ThemeProvider } from './lib/theme';
import { injectGlobals } from './styles/globals';

addEventListener('vite:preloadError', () => {
  try {
    if (sessionStorage.getItem('reloaded-build') === import.meta.url) return;
    sessionStorage.setItem('reloaded-build', import.meta.url);
  } catch {
    return;
  }
  location.reload();
});

injectGlobals();
createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <Hero />
  </ThemeProvider>,
);
