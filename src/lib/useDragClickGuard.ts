import { useRef, type MouseEvent } from 'react';

export function useDragClickGuard() {
  const dragged = useRef(false);
  return {
    reset: () => {
      dragged.current = false;
    },
    start: () => {
      dragged.current = true;
    },
    isDragClick: (e: MouseEvent) => dragged.current && e.detail > 0,
  };
}
