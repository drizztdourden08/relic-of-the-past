/* @layer bridge-wasm @kind logic */
import type { MovedAir } from '../snow-field';
import { HOLD } from '../snow-land';
import type { SnowLand } from '../snow-land';
import { valueAt } from '../snow-land/value-at';
import { SHELTER } from './ash-field.constants';

const isSheltered = ({ width, height, hold }: SnowLand, x: number, y: number, air: MovedAir): boolean => {
  const speed = Math.hypot(air.x, air.y);
  if (speed < SHELTER.calm) return false;
  for (const step of SHELTER.steps) {
    const col = Math.floor(x - (air.x / speed) * step), row = Math.floor(y - (air.y / speed) * step);
    if (col < 0 || row < 0 || col >= width || row >= height) return false;
    if (valueAt(hold, (row * width + col) * HOLD.channels + HOLD.order) > SHELTER.high + step * SHELTER.perStep) return true;
  }
  return false;
};

export { isSheltered };
