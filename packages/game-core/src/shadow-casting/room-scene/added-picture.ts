/* @layer bridge-wasm @kind logic */
import type { AddedLamp } from '../../shadow-casting-types';
import { tileReader, TILE_PX } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { FULL_CHANNEL, GLASS_CHANNELS, PALETTE_COLORS, PALETTE_MASK, PALETTE_SHIFT, ROOM_SIDE } from './room-scene.constants';
import { screenColor } from './screen-color';

const addedPicture = (tiles: AreaTiles, added: readonly AddedLamp[]): Uint8Array | null => {
  if (added.length === 0) return null;
  const out = new Uint8Array(ROOM_SIDE * ROOM_SIDE * GLASS_CHANNELS), tileOf = tileReader(tiles);
  const lay = (word: number, left: number, top: number): void => {
    const palette = ((word >> PALETTE_SHIFT) & PALETTE_MASK) * PALETTE_COLORS;
    for (const [at, pixel] of tileOf(word).pixels.entries()) {
      if (pixel === 0) continue;
      const x = left + (at % TILE_PX), y = top + Math.floor(at / TILE_PX);
      out.set([...screenColor(tiles.cgram[palette + pixel] ?? 0), FULL_CHANNEL], (y * ROOM_SIDE + x) * GLASS_CHANNELS);
    }
  };
  for (const { words, left, top } of added) {
    for (const [row, line] of words.entries()) for (const [col, word] of line.entries()) lay(word, left + col * TILE_PX, top + row * TILE_PX);
  }
  return out;
};

export { addedPicture };
