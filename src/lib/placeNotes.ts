export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Point {
  x: number;
  y: number;
}

const STEP = 12;
const GAP = 10;
const HARD = 3000;
const SOFT = 600;

const overlap = (a: Rect, b: Rect) =>
  Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) *
  Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

const hidden = (a: Rect, b: Rect) =>
  overlap(a, b) / Math.min(a.w * a.h, b.w * b.h);

const inflate = (r: Rect, by: number): Rect => ({
  x: r.x - by,
  y: r.y - by,
  w: r.w + by * 2,
  h: r.h + by * 2,
});

export function placeNotes({
  notes,
  placed,
  hard,
  soft,
  bounds,
}: {
  notes: { key: string; w: number; h: number; anchor: Point }[];
  placed: Rect[];
  hard: Rect[];
  soft: Rect[];
  bounds: Rect;
}) {
  const blocked = [...hard, ...placed].map((r) => inflate(r, GAP));
  const positions: Record<string, Point> = {};

  for (const note of notes) {
    const maxX = Math.max(bounds.x, bounds.x + bounds.w - note.w);
    const maxY = Math.max(bounds.y, bounds.y + bounds.h - note.h);
    let best: Point = { x: bounds.x, y: bounds.y };
    let bestCost = Infinity;

    for (let y = bounds.y; y <= maxY; y += STEP) {
      for (let x = bounds.x; x <= maxX; x += STEP) {
        const r = { x, y, w: note.w, h: note.h };
        let cost = Math.hypot(
          x + note.w / 2 - note.anchor.x,
          y + note.h / 2 - note.anchor.y,
        );
        if (cost >= bestCost) continue;
        for (const b of blocked) cost += HARD * hidden(r, b);
        if (cost >= bestCost) continue;
        for (const s of soft) cost += SOFT * hidden(r, s);
        if (cost < bestCost) {
          bestCost = cost;
          best = { x, y };
        }
      }
    }

    positions[note.key] = best;
    blocked.push(inflate({ ...best, w: note.w, h: note.h }, GAP));
  }
  return positions;
}
