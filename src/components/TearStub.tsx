import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { cv } from '../content';
import { useDragClickGuard } from '../lib/useDragClickGuard';
import { GIVE, stub } from '../styles/tear-stub';

const LABEL = 'Tear for CV';
const AGAIN = 'Download again';
const TEAR_PX = 60;
const SLOP_PX = 3;
const HELD = 0.9;
const HINGE = 16;
const FLECKS = [
  [18, -10, 34, -90],
  [41, 6, 46, 120],
  [67, -4, 28, -150],
  [86, 12, 40, 80],
] as const;

const giveAt = (pull: number) => {
  const i = Math.max(
    1,
    GIVE.findIndex(([at]) => at >= pull),
  );
  const [x0, y0] = GIVE[i - 1];
  const [x1, y1] = GIVE[i];
  return y0 + ((pull - x0) / (x1 - x0)) * (y1 - y0);
};

export function TearStub() {
  const [from, setFrom] = useState<number>();
  const [pull, setPull] = useState(0);
  const [side, setSide] = useState(1);
  const origin = useRef<{ x: number; y: number }>(null);
  const drag = useDragClickGuard();
  const torn = from !== undefined;

  const tear = () => {
    if (!torn) setFrom(pull);
  };

  const grab = (e: PointerEvent<HTMLAnchorElement>) => {
    drag.reset();
    if (torn || e.button !== 0) return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    setSide(e.clientX > left + width / 2 ? -1 : 1);
    origin.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const move = (e: PointerEvent) => {
    if (torn || !origin.current) return;
    const dx = e.clientX - origin.current.x;
    const dy = e.clientY - origin.current.y;
    if (Math.hypot(dx, dy) >= SLOP_PX) drag.start();
    setPull(Math.max(0, Math.min(dy / TEAR_PX, 1)) * HELD);
  };

  const drop = (e: PointerEvent<HTMLAnchorElement>) => {
    if (torn || !origin.current) return;
    const far = e.clientY - origin.current.y >= TEAR_PX;
    origin.current = null;
    if (far) e.currentTarget.click();
    else setPull(0);
  };

  const space = (e: KeyboardEvent<HTMLAnchorElement>) => {
    if (e.key !== ' ') return;
    e.preventDefault();
    if (!e.repeat) e.currentTarget.click();
  };

  const vars = {
    '--give': giveAt(pull),
    '--from': from,
    '--side': side,
    '--turn': `${-HINGE * side}deg`,
    '--hinge': side > 0 ? '100%' : '0%',
  } as CSSProperties;

  return (
    <>
      <a
        href={cv.href}
        download={cv.fileName}
        draggable={false}
        aria-label={torn ? AGAIN : LABEL}
        className={stub}
        style={vars}
        data-held={pull > 0 ? '' : undefined}
        data-torn={torn ? '' : undefined}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={drop}
        onPointerCancel={() => {
          origin.current = null;
          setPull(0);
        }}
        onKeyDown={space}
        onClick={(e) => {
          if (drag.isDragClick(e)) e.preventDefault();
          else tear();
        }}
      >
        {torn && (
          <span className='again' aria-hidden='true'>
            {AGAIN}
          </span>
        )}
        <span className='fall' aria-hidden='true'>
          <span className='tag'>
            <span className='sheet'>
              <span>↓&nbsp;{LABEL}</span>
            </span>
          </span>
        </span>
        <span className='perforation' />
        {torn &&
          FLECKS.map(([at, x, y, spin]) => (
            <span
              key={at}
              className='fleck'
              style={
                {
                  left: `${at}%`,
                  '--along': (side > 0 ? at : 100 - at) / 100,
                  '--x': `${x}px`,
                  '--y': `${y}px`,
                  '--spin': `${spin}deg`,
                } as CSSProperties
              }
            />
          ))}
      </a>
      <span className='sr' role='status'>
        {torn ? 'CV download started' : ''}
      </span>
    </>
  );
}
