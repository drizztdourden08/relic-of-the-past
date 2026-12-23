/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { useWindowDrag } from '@app/hud-layout-editing/useWindowDrag';
import { SCRUB_TRAVEL, STRIDE } from '../ValueInput.constants';
import type { PointerEvent as ReactPointerEvent } from 'react';

const useScrub = (onStep: (steps: number) => void): (event: ReactPointerEvent) => void => {
  const done = useRef(0);
  const begin = useWindowDrag((travel, event) => {
    const steps = Math.trunc(travel.x / SCRUB_TRAVEL);
    const fresh = steps - done.current;
    if (fresh === 0) return;
    done.current = steps;
    onStep(event.shiftKey ? fresh * STRIDE : fresh);
  });

  return (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    done.current = 0;
    begin(event);
  };
};

export { useScrub };
