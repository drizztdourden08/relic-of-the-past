/* @layer renderer-hud @kind logic */
import type { HTMLAttributes, TouchList } from 'react';
import { zoomMapPage } from '@app/game/map-view';

const WHEEL_SPEED = 0.0015;

type ZoomHandlers = Pick<HTMLAttributes<HTMLElement>, 'onWheel' | 'onTouchMove' | 'onTouchEnd'>;

const spread = (touches: TouchList): number | null => {
  const [first, second] = [touches[0], touches[1]];
  return first && second ? Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY) : null;
};

const mapZoomHandlers = (): ZoomHandlers => {
  const pinch: { last: number | null } = { last: null };
  return {
    onWheel: ({ deltaY }) => zoomMapPage(Math.exp(-deltaY * WHEEL_SPEED)),
    onTouchMove: ({ touches }) => {
      const now = spread(touches);
      if (now !== null && pinch.last !== null && pinch.last > 0) zoomMapPage(now / pinch.last);
      pinch.last = now;
    },
    onTouchEnd: () => { pinch.last = null; },
  };
};

export { mapZoomHandlers };
