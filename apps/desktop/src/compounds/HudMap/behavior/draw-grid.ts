/* @layer renderer-hud @kind logic */
import { GRID_LINE, SCREEN_CELLS } from '../HudMap.constants';
import type { GridDrawing, MapBox, MapSight } from '../HudMap.type';

const linesIn = (middle: number, room: number): number[] => {
  const first = Math.ceil((middle - room / 2) / SCREEN_CELLS) * SCREEN_CELLS;
  return Array.from({ length: Math.floor(room / SCREEN_CELLS) + 1 }, (_, at) => first + at * SCREEN_CELLS);
};

const drawGrid = (ctx: CanvasRenderingContext2D, { sight, size, color }: GridDrawing): void => {
  const line = GRID_LINE / sight.scale;
  const [w, h] = [size.w / sight.scale, size.h / sight.scale];
  ctx.fillStyle = color;
  linesIn(sight.x, w).forEach((x) => ctx.fillRect(x - line / 2, sight.y - h / 2, line, h));
  linesIn(sight.y, h).forEach((y) => ctx.fillRect(sight.x - w / 2, y - line / 2, w, line));
};

export { drawGrid };
