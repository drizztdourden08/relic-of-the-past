/* @layer bridge-wasm @kind logic */
import { FLOOR_BEFORE } from './room-scene.constants';
import type { ColorAt, GlassPixel } from './room-scene.type';

const floorBefore = (colorAt: ColorAt, { x, y, down }: { x: number; y: number; down: number }): GlassPixel['color'] => {
  const { halfWidth, from, to, brightest, plain } = FLOOR_BEFORE, sum: [number, number, number] = [0, 0, 0];
  for (let ahead = from; ahead < to; ahead += 1) {
    for (let across = -halfWidth; across < halfWidth; across += 1) {
      const [red, green, blue] = colorAt(x + across, y + down * ahead);
      sum[0] += red;
      sum[1] += green;
      sum[2] += blue;
    }
  }
  const most = Math.max(1, ...sum), lit = (channel: number): number => brightest * (plain + ((1 - plain) * channel) / most);
  return [lit(sum[0]), lit(sum[1]), lit(sum[2])];
};

export { floorBefore };
