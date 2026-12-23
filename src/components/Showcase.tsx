import { lazy, Suspense, useState } from 'react';
import { hotspots } from '../content';
import { motion } from '../styles/motion';
import { dot, figure, stage } from '../styles/showcase';
import { avoid, hotspotAttr } from '../lib/dom';
import { useNotes } from '../lib/useNotes';

const loadNotes = () => import('./Notes');
const Notes = lazy(() =>
  loadNotes().then(
    (m) => ({ default: m.Notes }),
    () => ({ default: () => <></> }),
  ),
);

export function Showcase({ onLoaded }: { onLoaded: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const [wanted, setWanted] = useState(false);
  const { notes, isOpen, toggle, clear, place, raise, move } = useNotes();
  const markLoaded = () => {
    setLoaded(true);
    onLoaded();
  };

  return (
    <div className={stage}>
      <div className={`${figure} ${loaded ? motion.rise : motion.pending}`}>
        <div className='photo' {...avoid.soft}>
          <img
            ref={(el) => {
              if (el?.complete) markLoaded();
            }}
            src='/runner.webp'
            alt='Zhivche running a race'
            draggable={false}
            width={342}
            height={876}
            fetchPriority='high'
            decoding='async'
            onLoad={markLoaded}
            onError={markLoaded}
          />
        </div>
        {loaded &&
          hotspots.map((h, i) => (
            <button
              key={h.id}
              type='button'
              {...hotspotAttr(h.id)}
              {...avoid.hard}
              className={`${dot} ${motion.popIn(400 + i * 60)}`}
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              aria-label={h.label}
              aria-expanded={isOpen(h.id)}
              onPointerEnter={loadNotes}
              onFocus={loadNotes}
              onClick={() => {
                setWanted(true);
                toggle(h);
              }}
            />
          ))}
      </div>
      {wanted && (
        <Suspense>
          <Notes
            notes={notes}
            onPlace={place}
            onRaise={raise}
            onMove={move}
            onClear={clear}
          />
        </Suspense>
      )}
    </div>
  );
}
