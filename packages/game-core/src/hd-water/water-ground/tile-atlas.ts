/* @layer bridge-wasm @kind logic */
import { TILE_NUMBER_MASK, TILE_PX } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { decodeTile } from '../../shadow-casting/area-tiles/decode-tile';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { ATLAS_SIDE, TILES_ACROSS } from './water-ground.constants';

const tileAtlas = ({ vram, tileBase }: Pick<AreaTiles, 'vram' | 'tileBase'>, words: Uint16Array): Uint8Array => {
  const atlas = new Uint8Array(ATLAS_SIDE * ATLAS_SIDE);
  const numbers = new Set(Array.from(words, (word) => word & TILE_NUMBER_MASK));
  for (const number of numbers) {
    const corner = Math.floor(number / TILES_ACROSS) * TILE_PX * ATLAS_SIDE + (number % TILES_ACROSS) * TILE_PX;
    const pixels = decodeTile(vram, tileBase, number);
    for (let row = 0; row < TILE_PX; row += 1) atlas.set(pixels.subarray(row * TILE_PX, (row + 1) * TILE_PX), corner + row * ATLAS_SIDE);
  }
  return atlas;
};

export { tileAtlas };
