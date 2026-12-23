import { useEffect, useState } from 'react';
import { footer, header, page } from '../styles/hero';
import { motion } from '../styles/motion';
import { Masthead } from './Masthead';
import { ThemeToggle } from './ThemeToggle';
import { Identity } from './Identity';
import { SocialLinks } from './SocialLinks';
import { Showcase } from './Showcase';
import { Background } from './Background';
import { Bib } from './Bib';
import { avoid } from '../lib/dom';

const MAX_WAIT_MS = 1200;

export function Hero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), MAX_WAIT_MS);
    return () => clearTimeout(timer);
  }, []);

  const enter = (animation: string) => (ready ? animation : motion.pending);
  return (
    <main className={page}>
      <Background />
      <header
        className={`${header} ${enter(motion.fadeIn(0))}`}
        {...avoid.hard}
      >
        <Masthead />
        <ThemeToggle />
      </header>
      <Bib className={enter(motion.fadeIn(180))} />
      <Showcase onLoaded={() => setReady(true)} />
      <footer className={footer} {...avoid.soft}>
        <Identity className={enter(motion.fadeUp(60))} />
        <SocialLinks className={enter(motion.fadeUp(120))} />
      </footer>
    </main>
  );
}
