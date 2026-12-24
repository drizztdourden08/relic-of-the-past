/* @layer renderer-components @kind logic */
import { ZOOM_MAX, ZOOM_MIN } from './stage-view.constants';
import type { ZoomLevel } from './stage-view.type';

const steppedZoom = (level: ZoomLevel, dir: 1 | -1, fit: number): ZoomLevel => {
  if (level !== 'fit') return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, level + dir));
  const next = dir > 0 ? Math.floor(fit) + 1 : Math.ceil(fit) - 1;
  return next < ZOOM_MIN || next > ZOOM_MAX ? 'fit' : next;
};

export { steppedZoom };
