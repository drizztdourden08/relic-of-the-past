/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef } from 'react';
import type { DragMove, DragStart, DragTravel } from './window-drag.type';

const useWindowDrag = (onMove: DragMove, onEnd?: () => void): DragStart => {
  const held = useRef<DragTravel | null>(null);
  const api = useRef({ onMove, onEnd });
  api.current = { onMove, onEnd };

  useEffect(() => {
    const move = (event: PointerEvent): void => {
      const from = held.current;
      if (from) api.current.onMove({ x: event.clientX - from.x, y: event.clientY - from.y }, event);
    };
    const drop = (): void => {
      if (!held.current) return;
      held.current = null;
      api.current.onEnd?.();
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', drop);
    window.addEventListener('pointercancel', drop);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', drop);
      window.removeEventListener('pointercancel', drop);
    };
  }, []);

  return useCallback((event) => { held.current = { x: event.clientX, y: event.clientY }; }, []);
};

export { useWindowDrag };
