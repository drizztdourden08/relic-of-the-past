/* @layer bridge-wasm @kind logic */
import type { HoleRoom } from '../hole-mask';
import { CHANNEL } from './live-holes.constants';

const wallLight = ({ wall }: HoleRoom, palette: Uint16Array): number => {
  let sum = 0;
  for (const ink of wall) {
    const color = palette[ink] ?? 0;
    sum += (color & CHANNEL) + ((color >> 5) & CHANNEL) + ((color >> 10) & CHANNEL);
  }
  return sum;
};

export { wallLight };
