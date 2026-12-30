/* @layer bridge-wasm @kind logic */
import { PALETTE_ROW_MASK, PALETTE_SHIFT, TILE_NUMBER_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { decodeTile } from '../../shadow-casting/area-tiles/decode-tile';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { OUTDOOR_OPEN_TILES, OUTDOOR_ROW } from './water-ground.constants';

const hasOutdoorWater = ({ vram, tileBase }: Pick<AreaTiles, 'vram' | 'tileBase'>, words: Uint16Array): boolean =>
  OUTDOOR_OPEN_TILES.some(([tile, color]) =>
    words.some((word) => (word & TILE_NUMBER_MASK) === tile && ((word >> PALETTE_SHIFT) & PALETTE_ROW_MASK) === OUTDOOR_ROW)
    && decodeTile(vram, tileBase, tile).every((pixel) => pixel === color));

export { hasOutdoorWater };
