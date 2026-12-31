/* @layer bridge-wasm @kind logic */
import { LIGHT_PIXEL } from '../places/places.constants';
import type { ShiftNames } from './shift-names.type';

const shiftNames = (mask: Uint8Array, { across, part, by }: ShiftNames): void => {
  if (by === 0) return;
  for (let row = part.y; row < part.y + part.height; row += 1) {
    const start = (row * across + part.x) * LIGHT_PIXEL + 1;
    for (let at = start; at < start + part.width * LIGHT_PIXEL; at += LIGHT_PIXEL) if (mask[at]) mask[at] = (mask[at] ?? 0) + by;
  }
};

export { shiftNames };
