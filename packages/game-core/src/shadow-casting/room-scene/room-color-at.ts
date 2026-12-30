/* @layer bridge-wasm @kind logic */
import { tileReader, TILE_PX } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { FIVE_BITS, PALETTE_COLORS, PALETTE_MASK, PALETTE_SHIFT, ROOM_CELLS, ROOM_TILES } from './room-scene.constants';
import type { ColorAt } from './room-scene.type';

const roomColorAt = (tiles: AreaTiles): ColorAt => {
  const tileOf = tileReader(tiles), { words, cgram } = tiles;
  const entryOf = (word: number, at: number): number => {
    const pixel = tileOf(word).pixels[at] ?? 0;
    return pixel === 0 ? 0 : ((word >> PALETTE_SHIFT) & PALETTE_MASK) * PALETTE_COLORS + pixel;
  };
  return (x, y) => {
    const cell = Math.floor(y / TILE_PX) * ROOM_TILES + Math.floor(x / TILE_PX), at = (y % TILE_PX) * TILE_PX + (x % TILE_PX);
    const value = cgram[entryOf(words[cell] ?? 0, at) || entryOf(words[ROOM_CELLS + cell] ?? 0, at)] ?? 0;
    const channel = (shift: number): number => (((value >> shift) & FIVE_BITS) * 255) / FIVE_BITS;
    return [channel(0), channel(5), channel(10)];
  };
};

export { roomColorAt };
