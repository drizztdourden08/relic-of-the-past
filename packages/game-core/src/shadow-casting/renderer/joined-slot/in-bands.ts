/* @layer bridge-wasm @kind logic */
import type { Rect } from '../../joined-land';
import { BAND_PX } from './joined-slot.constants';

const inBands = (part: Rect): readonly Rect[] => {
  const bands: Rect[] = [];
  for (let top = Math.floor(part.top / BAND_PX) * BAND_PX; top < part.bottom; top += BAND_PX) {
    bands.push({ ...part, top: Math.max(part.top, top), bottom: Math.min(part.bottom, top + BAND_PX) });
  }
  return bands;
};

export { inBands };
