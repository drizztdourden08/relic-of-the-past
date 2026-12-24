/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import { steppedZoom } from './stepped-zoom';
import type { StageWheelInput } from './stage-view.type';

const useStageWheel = (input: StageWheelInput): void => {
  const live = useRef(input);
  live.current = input;
  const { paneRef } = input;

  useEffect(() => {
    const pane = paneRef.current;
    if (!pane) return;
    const onWheel = (event: WheelEvent): void => {
      const { zoom, fit } = live.current;
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        zoom.setLevel(steppedZoom(zoom.level, event.deltaY < 0 ? 1 : -1, fit));
        return;
      }
      if (zoom.level === 'fit') return;
      event.preventDefault();
      const across = event.shiftKey ? event.deltaY : event.deltaX;
      const down = event.shiftKey ? 0 : event.deltaY;
      zoom.setPan({ x: zoom.pan.x - across, y: zoom.pan.y - down });
    };
    pane.addEventListener('wheel', onWheel, { passive: false });
    return () => pane.removeEventListener('wheel', onWheel);
  }, [paneRef]);
};

export { useStageWheel };
