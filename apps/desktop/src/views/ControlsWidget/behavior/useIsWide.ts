/* @layer renderer-widgets @kind hook */
import { useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

const useIsWide = (width: number): { boxRef: RefObject<HTMLElement | null>; isWide: boolean } => {
  const boxRef = useRef<HTMLElement>(null);
  const [isWide, setWide] = useState(false);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const observer = new ResizeObserver(() => setWide(box.clientWidth >= width));
    observer.observe(box);
    return () => observer.disconnect();
  }, [width]);

  return { boxRef, isWide };
};

export { useIsWide };
