import { useSyncExternalStore } from 'react';
import { Hazeglow, parseConfig } from 'hazeglow';
import { useTheme } from '../lib/theme';
import { backdrop } from '../styles/hero';
import { colors, inkRamp, skyRamp } from '../styles/tokens';

const dark = parseConfig({
  version: 1,
  seed: 977372186,
  shape: 'blob',
  center: [0.5, 0.42],
  size: [0.5, 0.82],
  roundness: 0.85,
  softness: 0.7,
  rotation: 0,
  rampDirection: 0,
  angle: 90,
  warp: 0.135,
  warpScale: 0.827,
  palette: skyRamp,
  background: colors.night,
  mesh: [],
  grain: 0.429,
  motion: 'none',
  speed: 1,
  loop: 0,
  hover: 0,
  hoverMode: 'pull',
  effect: 'none',
  effectSize: 14,
  effectAmount: 0.5,
});

const light = {
  ...dark,
  palette: inkRamp,
  background: colors.aliceBlue2,
};

const tall: [number, number] = [1.15, 0.68];

const portrait = '(orientation: portrait)';
const watch = (onChange: () => void) => {
  const mq = matchMedia(portrait);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};

export function Background() {
  const isTall = useSyncExternalStore(
    watch,
    () => matchMedia(portrait).matches,
  );
  const { mode } = useTheme();
  const config = mode === 'dark' ? dark : light;
  return (
    <div className={backdrop} aria-hidden='true'>
      <Hazeglow config={isTall ? { ...config, size: tall } : config} />
    </div>
  );
}
