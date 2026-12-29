/* @layer renderer-widgets @kind hook */
import { useLayoutEffect, useRef, useState } from 'react';
import type { InkBounds, InkFit } from '../ControlsWidget.type';
import { inkBounds } from './ink-bounds';

const useInkBounds = (): InkFit => {
  const drawnRef = useRef<HTMLElement>(null);
  const [ink, setInk] = useState<InkBounds | null>(null);

  useLayoutEffect(() => {
    const drawn = drawnRef.current;
    if (!drawn) return undefined;
    const read = (): void => {
      const next = inkBounds(drawn);
      setInk((last) => (JSON.stringify(last) === JSON.stringify(next) ? last : next));
    };
    read();
    const changes = new MutationObserver(read);
    changes.observe(drawn, { childList: true, subtree: true, attributes: true, attributeFilter: ['d', 'width', 'height'] });
    return () => changes.disconnect();
  }, []);

  return { drawnRef, ink };
};

export { useInkBounds };
