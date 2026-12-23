import { useEffect, useState } from 'react';
import { pill } from '../styles/age-pill';
import { finePointer } from '../styles/mixins';
import { profile } from '../content';

const BIRTH = new Date(profile.birthDate).getTime();
const MS_YEAR = 365.2425 * 24 * 60 * 60 * 1000;
const ageNow = () => (Date.now() - BIRTH) / MS_YEAR;

export function AgePill() {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const active = hovered || pinned;
  const [live, setLive] = useState<string | null>(null);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const tick = () => {
      setLive(ageNow().toFixed(8));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      setLive(null);
    };
  }, [active]);

  const touch = !matchMedia(finePointer).matches;

  return (
    <button
      type='button'
      className={pill}
      aria-pressed={pinned}
      onMouseEnter={() => !touch && setHovered(true)}
      onMouseLeave={() => !touch && setHovered(false)}
      onFocus={() => !touch && setHovered(true)}
      onBlur={() => {
        setHovered(false);
        setPinned(false);
      }}
      onClick={() => setPinned((p) => !p)}
    >
      <span className='lbl' aria-hidden='true'>
        Age
      </span>
      <span className='num' aria-hidden='true'>
        {live ?? Math.floor(ageNow())}
      </span>
      <span className='sr'>Age {Math.floor(ageNow())}</span>
    </button>
  );
}
