/* @layer renderer-hud @kind logic */
import { GRID_LINE, SCREEN_CELLS } from '../HudMap.constants';
import type { MapBox, MapSight } from '../HudMap.type';

const drawGrid = (ctx: CanvasRenderingContext2D, { x, y, w, h }: MapBox, sight: MapSight, color: string): void => {
  const wide = GRID_LINE / sight.scale;
  ctx.fillStyle = color;
  for (let at = 0; at <= w; at += SCREEN_CELLS) ctx.fillRect(x + at - wide / 2, y - wide / 2, wide, h + wide);
  for (let at = 0; at <= h; at += SCREEN_CELLS) ctx.fillRect(x - wide / 2, y + at - wide / 2, w + wide, wide);
};

export { drawGrid };
