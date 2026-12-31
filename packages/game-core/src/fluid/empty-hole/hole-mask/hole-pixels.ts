/* @layer bridge-wasm @kind logic */
import { tileReader } from '../../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../../shadow-casting/area-tiles';
import { HOLE_TILES, ROOM_CELLS, ROOM_PIXELS, ROOM_TILES, TILE, TILE_NUMBER } from './hole-mask.constants';

const isHoleTile = (word: number): boolean => HOLE_TILES.has(word & TILE_NUMBER);

const holePixels = (tiles: AreaTiles): Uint8Array | null => {
  const tileOf = tileReader(tiles), isHole = new Uint8Array(ROOM_PIXELS * ROOM_PIXELS);
  const openIn = (word: number, at: number): boolean => isHoleTile(word) && tileOf(word).pixels[at] === 0;
  let hasHole = false;
  for (let cell = 0; cell < ROOM_CELLS; cell += 1) {
    const upper = tiles.words[cell] ?? 0, lower = tiles.words[ROOM_CELLS + cell] ?? 0;
    if (!isHoleTile(upper) && !isHoleTile(lower)) continue;
    hasHole = true;
    const from = Math.floor(cell / ROOM_TILES) * TILE * ROOM_PIXELS + (cell % ROOM_TILES) * TILE;
    for (let at = 0; at < TILE * TILE; at += 1) {
      if (openIn(upper, at) || openIn(lower, at)) isHole[from + Math.floor(at / TILE) * ROOM_PIXELS + (at % TILE)] = 1;
    }
  }
  return hasHole ? isHole : null;
};

export { holePixels };
