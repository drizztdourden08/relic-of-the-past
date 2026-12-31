/* @layer bridge-wasm @kind logic */
import { HOLD, SORT } from '../snow-land';
import type { SnowLand } from '../snow-land';

const isOpenAt = ({ width, height, hold }: SnowLand, x: number, y: number): boolean =>
  x >= 0 && y >= 0 && x < width && y < height && hold[(y * width + x) * HOLD.channels + HOLD.sort] === SORT.ground;

export { isOpenAt };
