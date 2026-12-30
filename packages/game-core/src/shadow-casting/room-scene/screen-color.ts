/* @layer bridge-wasm @kind logic */
import { FIVE_BITS, FULL_CHANNEL } from './room-scene.constants';
import type { GlassPixel } from './room-scene.type';

const screenColor = (value: number): GlassPixel['color'] => {
  const channel = (shift: number): number => (((value >> shift) & FIVE_BITS) * FULL_CHANNEL) / FIVE_BITS;
  return [channel(0), channel(5), channel(10)];
};

export { screenColor };
