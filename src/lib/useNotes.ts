import { useRef, useState } from 'react';
import type { Hotspot } from '../content';
import type { Point, Rect } from './placeNotes';
import { narrowQuery } from '../styles/mixins';

export type NoteContent = { label: string; title: string } & (
  | { kind: 'summary'; points: string[] }
  | { kind: 'entry'; meta?: string; href?: string }
);

export interface Note {
  key: string;
  spotId: string;
  content: NoteContent;
  tilt: number;
  order: number;
  z: number;
  placement?: Rect;
}

const tiltFor = (key: string) => {
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) | 0;
  return ((Math.abs(h) % 61) - 30) / 10;
};

const notesFor = (spot: Hotspot): Pick<Note, 'key' | 'content'>[] => {
  if (!spot.items) {
    const { label, title, points } = spot;
    return [
      { key: spot.id, content: { kind: 'summary', label, title, points } },
    ];
  }
  return spot.items.map(({ title, meta, href, label = spot.label }) => ({
    key: `${spot.id}/${title}/${meta ?? ''}`,
    content: { kind: 'entry', label, title, meta, href },
  }));
};

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const top = useRef(0);

  const patch = (key: string, change: (note: Note) => Partial<Note>) =>
    setNotes((all) =>
      all.map((n) => (n.key === key ? { ...n, ...change(n) } : n)),
    );

  return {
    notes,
    isOpen: (spotId: string) => notes.some((n) => n.spotId === spotId),
    toggle: (spot: Hotspot) =>
      setNotes((all) =>
        all.some((n) => n.spotId === spot.id)
          ? all.filter((n) => n.spotId !== spot.id)
          : [
              ...(matchMedia(narrowQuery).matches ? [] : all),
              ...notesFor(spot).map((n, order) => ({
                ...n,
                spotId: spot.id,
                tilt: tiltFor(n.key),
                order,
                z: ++top.current,
              })),
            ],
      ),
    clear: () => setNotes([]),
    place: (placements: Record<string, Rect>) =>
      setNotes((all) =>
        all.map((n) =>
          placements[n.key] ? { ...n, placement: placements[n.key] } : n,
        ),
      ),
    move: (key: string, to: Point) =>
      patch(key, ({ placement }) => ({
        placement: placement && { ...placement, ...to },
      })),
    raise: (key: string) => patch(key, () => ({ z: ++top.current })),
  };
}
