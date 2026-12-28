/* @layer renderer-components @kind hook */
import { useLayoutEffect, useRef, useState } from 'react';
import type { BoxFit } from '../FitBox.type';

const useBoxFit = (limit: number): BoxFit => {
  const roomRef = useRef<HTMLElement>(null);
  const drawnRef = useRef<HTMLElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const room = roomRef.current;
    const drawn = drawnRef.current;
    if (!room || !drawn) return undefined;
    const fit = (): void => {
      if (drawn.offsetWidth === 0 || drawn.offsetHeight === 0) return;
      setScale(Math.min(limit, room.clientWidth / drawn.offsetWidth, room.clientHeight / drawn.offsetHeight));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(room);
    observer.observe(drawn);
    return () => observer.disconnect();
  }, [limit]);

  return { roomRef, drawnRef, scale };
};

export { useBoxFit };
