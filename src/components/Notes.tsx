import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  type Variants,
} from 'motion/react';
import { avoid, avoidElements, hotspotElement } from '../lib/dom';
import { placeNotes, type Point, type Rect } from '../lib/placeNotes';
import type { Note, NoteContent } from '../lib/useNotes';
import { useDragClickGuard } from '../lib/useDragClickGuard';
import {
  area as areaClass,
  layer,
  note as noteClass,
  putAway,
} from '../styles/notes';
import { ArrowUpRight } from './icons';

const spring = { type: 'spring', bounce: 0.25, duration: 0.6 } as const;

const toRect = (el: Element): Rect => {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
};

function dotCenter(spotId: string): Point {
  const dot = hotspotElement(spotId);
  if (!dot) return { x: innerWidth / 2, y: innerHeight / 2 };
  const { x, y, w, h } = toRect(dot);
  return { x: x + w / 2, y: y + h / 2 };
}

const paperProps = ({ kind }: NoteContent) => ({
  className: noteClass,
  'data-wide': kind === 'summary' ? '' : undefined,
});

function Content({ content }: { content: NoteContent }) {
  const href = content.kind === 'entry' ? content.href : undefined;
  return (
    <>
      <span className='label'>{content.label}</span>
      <span className='title'>
        {content.title}
        {href && <span className='sr'> (opens in new tab)</span>}
      </span>
      {content.kind === 'summary' ? (
        <ul className='points'>
          {content.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : (
        content.meta && <span className='meta'>{content.meta}</span>
      )}
      {href && <ArrowUpRight className='go' />}
    </>
  );
}

function NoteView({
  note,
  placement,
  area,
  onRaise,
  onMove,
}: {
  note: Note;
  placement: Rect;
  area: RefObject<HTMLDivElement | null>;
  onRaise: (key: string) => void;
  onMove: (key: string, to: Point) => void;
}) {
  const x = useMotionValue(placement.x);
  const y = useMotionValue(placement.y);
  const drag = useDragClickGuard();
  const [entered, setEntered] = useState(false);
  const { content } = note;
  const href = content.kind === 'entry' ? content.href : undefined;

  useEffect(() => {
    const sync = () =>
      requestAnimationFrame(() => onMove(note.key, { x: x.get(), y: y.get() }));
    addEventListener('resize', sync);
    return () => removeEventListener('resize', sync);
  });

  const variants: Variants = {
    inDot: () => {
      const dot = dotCenter(note.spotId);
      return {
        x: dot.x - placement.w / 2,
        y: dot.y - placement.h / 2,
        scale: 0.2,
        rotate: 0,
        opacity: 0,
        transition: {
          duration: 0.2,
          ease: [0.23, 1, 0.32, 1],
          delay: note.order * 0.03,
        },
      };
    },
    out: {
      x: placement.x,
      y: placement.y,
      scale: 1,
      rotate: note.tilt,
      opacity: 1,
      transition: { ...spring, delay: entered ? 0 : note.order * 0.045 },
    },
  };

  const shared = {
    ...paperProps(content),
    'data-key': note.key,
    style: { x, y, zIndex: note.z },
    variants,
    initial: 'inDot',
    animate: 'out',
    exit: 'inDot',
    onAnimationComplete: () => setEntered(true),
    drag: true,
    dragConstraints: area,
    dragElastic: 0.2,
    whileDrag: { scale: 1.05, rotate: 0 },
    onPointerDown: () => {
      drag.reset();
      onRaise(note.key);
    },
    onDragStart: drag.start,
    onDragTransitionEnd: () => onMove(note.key, { x: x.get(), y: y.get() }),
  };

  if (href)
    return (
      <motion.a
        {...shared}
        href={href}
        target='_blank'
        rel='noopener noreferrer'
        draggable={false}
        onClick={(e) => {
          if (drag.isDragClick(e)) e.preventDefault();
        }}
      >
        <Content content={content} />
      </motion.a>
    );
  return (
    <motion.div {...shared} role='note' tabIndex={0}>
      <Content content={content} />
    </motion.div>
  );
}

export function Notes({
  notes,
  onPlace,
  onRaise,
  onMove,
  onClear,
}: {
  notes: Note[];
  onPlace: (placements: Record<string, Rect>) => void;
  onRaise: (key: string) => void;
  onMove: (key: string, to: Point) => void;
  onClear: () => void;
}) {
  const area = useRef<HTMLDivElement>(null);
  const measured = useRef(new Map<string, HTMLElement>());
  const pending = notes.filter((n) => !n.placement);

  useLayoutEffect(() => {
    if (!pending.length || !area.current) return;
    const size = (key: string) => {
      const el = measured.current.get(key)!;
      return { w: el.offsetWidth, h: el.offsetHeight };
    };
    const found = placeNotes({
      notes: pending.map((n) => ({
        key: n.key,
        ...size(n.key),
        anchor: dotCenter(n.spotId),
      })),
      placed: notes.flatMap((n) => n.placement ?? []),
      hard: avoidElements('hard').map(toRect),
      soft: avoidElements('soft').map(toRect),
      bounds: toRect(area.current),
    });
    onPlace(
      Object.fromEntries(
        pending.map((n) => [n.key, { ...found[n.key], ...size(n.key) }]),
      ),
    );
  });

  useEffect(() => {
    if (!notes.length) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
      const key = document.activeElement?.getAttribute('data-key');
      const from = notes.find((n) => n.key === key);
      if (from) hotspotElement(from.spotId)?.focus();
      onClear();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  return (
    <MotionConfig reducedMotion='user'>
      <div className={layer}>
        <div ref={area} className={areaClass} />
        <AnimatePresence>
          {notes.length > 0 && (
            <motion.button
              key='put-away'
              type='button'
              className={putAway}
              {...avoid.hard}
              onClick={onClear}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Put away
            </motion.button>
          )}
          {notes.map(
            (n) =>
              n.placement && (
                <NoteView
                  key={n.key}
                  note={n}
                  placement={n.placement}
                  area={area}
                  onRaise={onRaise}
                  onMove={onMove}
                />
              ),
          )}
        </AnimatePresence>
        {pending.map((n) => (
          <div
            key={n.key}
            ref={(el) => {
              if (el) measured.current.set(n.key, el);
              else measured.current.delete(n.key);
            }}
            {...paperProps(n.content)}
            data-measure=''
            aria-hidden
          >
            <Content content={n.content} />
          </div>
        ))}
      </div>
    </MotionConfig>
  );
}
