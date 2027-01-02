/* @layer packages @kind logic */
import { TILE_BYTES, TILE_PIXELS } from './mod-people.constants';

const tileBytes = (colourAt: (x: number, y: number) => number): Uint8Array => {
  const bytes = new Uint8Array(TILE_BYTES);
  for (let y = 0; y < TILE_PIXELS; y += 1) {
    for (let x = 0; x < TILE_PIXELS; x += 1) {
      const colour = colourAt(x, y), bit = 7 - x;
      [y * 2, y * 2 + 1, 16 + y * 2, 17 + y * 2].forEach((at, plane) => { bytes[at] = (bytes[at] ?? 0) | (((colour >> plane) & 1) << bit); });
    }
  }
  return bytes;
};

export { tileBytes };
