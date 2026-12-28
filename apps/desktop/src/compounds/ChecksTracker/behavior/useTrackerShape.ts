/* @layer renderer-components @kind hook */
import { useLayoutEffect, useState } from 'react';
import type { RefObject } from 'react';
import type { TrackerShape } from '../ChecksTracker.type';
import { sameShape } from './same-shape';
import { FIRST_SHAPE } from './tracker-shape.constants';
import { trackerShapeOf } from './tracker-shape-of';

const useTrackerShape = (ref: RefObject<HTMLElement | null>, depth: number): TrackerShape => {
  const [shape, setShape] = useState(FIRST_SHAPE);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const measure = (): void => {
      const width = element.clientWidth;
      if (width === 0) return;
      const next = trackerShapeOf(width, depth);
      setShape((held) => (sameShape(held, next) ? held : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, depth]);

  return shape;
};

export { useTrackerShape };
