/* @layer shared-storage @kind logic */
import { SPRITE_TABLE_BYTES } from '@rotp/game-core';
import { SPRITE_CELL_SIZE } from '../sprite-pack.constants';
import { PLANES, PLANE_PAIR_BYTES, LEFT_BIT } from './planar-cell.constants';

const planarCell = (pixels: Uint8Array): Uint8Array => {
  const out = new Uint8Array(SPRITE_TABLE_BYTES.cellPixels);
  pixels.forEach((index, at) => {
    const row = Math.floor(at / SPRITE_CELL_SIZE);
    const bit = LEFT_BIT >> (at % SPRITE_CELL_SIZE);
    for (let plane = 0; plane < PLANES; plane += 1) {
      const byte = (plane >> 1) * PLANE_PAIR_BYTES + row * 2 + (plane & 1);
      if (index & (1 << plane)) out[byte] = (out[byte] ?? 0) | bit;
    }
  });
  return out;
};

export { planarCell };
