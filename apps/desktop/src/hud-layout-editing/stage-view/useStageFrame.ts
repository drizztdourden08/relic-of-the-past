/* @layer renderer-components @kind hook */
import { useEffect, useRef, useState } from 'react';
import { useWindowDrag } from '../useWindowDrag';
import { EDGE_ROOM, MIDDLE_BUTTON, MIN_FIT } from './stage-view.constants';
import { useStageWheel } from './useStageWheel';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { Size } from '@rotp/hud';
import type { StageFrame, StagePan, StageZoom } from './stage-view.type';

const useStageFrame = (view: Size, zoom: StageZoom): StageFrame => {
  const paneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [pane, setPane] = useState<Size>({ w: 0, h: 0 });
  const panFrom = useRef<StagePan>(zoom.pan);

  useEffect(() => {
    const element = paneRef.current;
    if (!element) return;
    const measure = (): void => setPane({ w: element.clientWidth, h: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const fit = pane.w > 0 && pane.h > 0 ? Math.max(MIN_FIT, Math.min((pane.w - 2 * EDGE_ROOM) / view.w, pane.h / view.h)) : 1;
  const scale = zoom.level === 'fit' ? fit : zoom.level;
  useStageWheel({ paneRef, zoom, fit });

  const begin = useWindowDrag((travel) => {
    zoom.setPan({ x: panFrom.current.x + travel.x, y: panFrom.current.y + travel.y });
  });

  const startPan = (event: ReactPointerEvent): void => {
    if (event.button !== MIDDLE_BUTTON || zoom.level === 'fit') return;
    event.preventDefault();
    panFrom.current = zoom.pan;
    begin(event);
  };

  const origin = {
    x: Math.round((pane.w - view.w * scale) / 2 + zoom.pan.x),
    y: Math.round((pane.h - view.h * scale) / 2 + zoom.pan.y),
  };

  return { paneRef, stageRef, scale, origin, startPan };
};

export { useStageFrame };
