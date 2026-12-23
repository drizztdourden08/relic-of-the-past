/* @layer renderer-hud @kind logic */
import type { HudRect } from './node-drawing.type';

const seenRect = ({ x, y, w, h }: HudRect, zoom: number): HudRect => ({
  x: x - (w * (zoom - 1)) / 2, y: y - (h * (zoom - 1)) / 2, w: w * zoom, h: h * zoom,
});

export { seenRect };
