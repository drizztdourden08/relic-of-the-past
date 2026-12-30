/* @layer bridge-wasm @kind logic */
import { FLOOR_BEFORE } from './room-scene.constants';
import type { ColorAt, GlassPixel } from './room-scene.type';

const floorBefore = (colorAt: ColorAt, { x, y, down }: { x: number; y: number; down: number }): GlassPixel['color'] => {
  const { halfWidth, from, to, brightest, plain } = FLOOR_BEFORE, sum: [number, number, number] = [0, 0, 0];
  const rows = Array.from({ length: to - from }, (_, row) => y + down * (from + row)), columns = Array.from({ length: halfWidth * 2 }, (_, column) => x - halfWidth + column);
  for (const [red, green, blue] of rows.flatMap((row) => columns.map((column) => colorAt(column, row)))) {
    sum[0] += red;
    sum[1] += green;
    sum[2] += blue;
  }
  const most = Math.max(1, ...sum), lit = (channel: number): number => brightest * (plain + ((1 - plain) * channel) / most);
  return [lit(sum[0]), lit(sum[1]), lit(sum[2])];
};

export { floorBefore };
