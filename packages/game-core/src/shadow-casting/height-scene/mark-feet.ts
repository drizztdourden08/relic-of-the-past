/* @layer bridge-wasm @kind logic */
import { FEET_SPREAD } from './height-scene.constants';

const markFeet = (feet: Uint8Array, width: number, { x, bottom }: { x: number; bottom: number }): void => {
  for (const { across, down, mark } of FEET_SPREAD) {
    const col = x + across, cell = (bottom + down) * width + col;
    if (col >= 0 && col < width && cell < feet.length) feet[cell] = Math.max(feet[cell] ?? 0, mark);
  }
};

export { markFeet };
