/* @layer bridge-wasm @kind logic */
import { BLACK_LIMIT, COLOR_SHIFTS, DARKEST, GROUND_COLORS } from './core-frame.constants';
import type { HeaderReader } from './core-frame.type';

const isBlackPicture = (heap: Uint8Array, at: HeaderReader): boolean => {
  if (at('brightness') === 0) return true;
  const colors = new Uint16Array(heap.buffer, heap.byteOffset + at('cgram'), GROUND_COLORS);
  return colors.every((color) => COLOR_SHIFTS.every((shift) => ((color >> shift) & DARKEST) <= BLACK_LIMIT));
};

export { isBlackPicture };
