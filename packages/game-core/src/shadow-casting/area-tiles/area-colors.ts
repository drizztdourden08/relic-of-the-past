/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from './area-tiles.type';
import { CHANNEL_MASK, CHANNEL_SCALE, LAID_ALPHA } from './area-tiles.constants';

const areaColors = ({ entries, laid }: AreaPixels, cgram: Uint16Array): Uint8ClampedArray<ArrayBuffer> => {
  const out = new Uint8ClampedArray(entries.length * 4);
  for (const [at, entry] of entries.entries()) {
    const color = cgram[entry] ?? 0;
    out[at * 4] = (color & CHANNEL_MASK) * CHANNEL_SCALE;
    out[at * 4 + 1] = ((color >> 5) & CHANNEL_MASK) * CHANNEL_SCALE;
    out[at * 4 + 2] = ((color >> 10) & CHANNEL_MASK) * CHANNEL_SCALE;
    out[at * 4 + 3] = laid[at] ? LAID_ALPHA : 255;
  }
  return out;
};

export { areaColors };
