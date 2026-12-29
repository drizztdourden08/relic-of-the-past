/* @layer shared-hud @kind logic */
import type { Rect } from '../layouts/geometry.type';
import { BLOCK_GAP } from './touch-pad.constants';
import type { HudTouchPad, Side } from './touch-pad.type';

const zoomWithin = (box: Rect, side: Side, { free, zoom }: HudTouchPad): number => {
  const margin = side === 'start' ? Math.max(BLOCK_GAP, box.x - free.x) : BLOCK_GAP;
  return Math.min(zoom, (free.w - margin - BLOCK_GAP) / box.w);
};

export { zoomWithin };
