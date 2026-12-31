/* @layer bridge-wasm @kind logic */
import { decodeTile } from '../../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../../shadow-casting/area-tiles';
import { TILE, WALL_ROW, WALL_SIDE, WALL_TILES } from './hole-mask.constants';

const INKS_PER_ROW = 16;

const wallInks = ({ vram, tileBase }: AreaTiles): Uint8Array => {
  const inks = new Uint8Array(WALL_SIDE * WALL_SIDE);
  for (const [place, tile] of WALL_TILES.entries()) {
    const left = (place % 2) * TILE, top = Math.floor(place / 2) * TILE, pixels = decodeTile(vram, tileBase, tile);
    for (const [at, pixel] of pixels.entries()) inks[(top + Math.floor(at / TILE)) * WALL_SIDE + left + (at % TILE)] = WALL_ROW * INKS_PER_ROW + pixel;
  }
  return inks;
};

export { wallInks };
