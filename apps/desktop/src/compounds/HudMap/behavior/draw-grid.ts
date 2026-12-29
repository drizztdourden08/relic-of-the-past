/* @layer renderer-hud @kind logic */
import { GRID_LINE, SCREEN_CELLS } from '../HudMap.constants';
import type { MapBox, MapSight } from '../HudMap.type';

interface Grid { box: MapBox; sight: MapSight; size: { w: number; h: number }; color: string }

const linesFrom = (origin: number, middle: number, room: number): number[] => {
  const first = origin + Math.ceil((middle - room / 2 - origin) / SCREEN_CELLS) * SCREEN_CELLS;
  return Array.from({ length: Math.floor(room / SCREEN_CELLS) + 1 }, (_, at) => first + at * SCREEN_CELLS);
};

const drawGrid = (ctx: CanvasRenderingContext2D, { box, sight, size, color }: Grid): void => {
  const line = GRID_LINE / sight.scale;
  const [w, h] = [size.w / sight.scale, size.h / sight.scale];
  ctx.fillStyle = color;
  linesFrom(box.x, sight.x, w).forEach((x) => ctx.fillRect(x - line / 2, sight.y - h / 2, line, h));
  linesFrom(box.y, sight.y, h).forEach((y) => ctx.fillRect(sight.x - w / 2, y - line / 2, w, line));
};

export { drawGrid };
