/* @layer bridge-wasm @kind logic */
import { tileReader, TILE_PX } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { PALETTE_COLORS, PALETTE_MASK, PALETTE_SHIFT } from './room-scene.constants';
import type { TilePixel } from './room-scene.type';
import { screenColor } from './screen-color';

const tileColors = (tiles: AreaTiles): ((word: number) => TilePixel[]) => {
  const tileOf = tileReader(tiles);
  return (word) => {
    const palette = ((word >> PALETTE_SHIFT) & PALETTE_MASK) * PALETTE_COLORS;
    return Array.from(tileOf(word).pixels).flatMap((pixel, at) =>
      (pixel === 0 ? [] : [{ x: at % TILE_PX, y: Math.floor(at / TILE_PX), color: screenColor(tiles.cgram[palette + pixel] ?? 0) }]));
  };
};

export { tileColors };
