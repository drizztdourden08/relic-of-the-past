/* @layer bridge-wasm @kind logic */
import { LIGHT_PIXEL } from '../places/places.constants';
import { AIR } from './land-pictures.constants';
import type { ShiftNames } from './shift-names.type';

const shiftNames = (mask: Uint8Array, { across, part, by }: ShiftNames): void => {
  if (by === 0) return;
  for (let row = part.y; row < part.y + part.height; row += 1) {
    const start = (row * across + part.x) * LIGHT_PIXEL + 1;
    for (let at = start; at < start + part.width * LIGHT_PIXEL; at += LIGHT_PIXEL) {
      const owner = mask[at] ?? 0;
      if (owner > 0 && owner < AIR) mask[at] = owner + by < AIR ? owner + by : 0;
    }
  }
};

export { shiftNames };
