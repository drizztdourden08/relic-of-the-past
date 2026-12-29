/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from './area-tiles.type';

const CHANNEL_MASK = 31;
const CHANNEL_SCALE = 255 / CHANNEL_MASK;

const areaColors = ({ entries }: AreaPixels, cgram: Uint16Array): Uint8ClampedArray<ArrayBuffer> => {
  const out = new Uint8ClampedArray(entries.length * 4);
  for (const [at, entry] of entries.entries()) {
    const color = cgram[entry] ?? 0;
    out[at * 4] = (color & CHANNEL_MASK) * CHANNEL_SCALE;
    out[at * 4 + 1] = ((color >> 5) & CHANNEL_MASK) * CHANNEL_SCALE;
    out[at * 4 + 2] = ((color >> 10) & CHANNEL_MASK) * CHANNEL_SCALE;
    out[at * 4 + 3] = 255;
  }
  return out;
};

export { areaColors };
