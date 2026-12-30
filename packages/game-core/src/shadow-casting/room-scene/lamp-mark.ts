/* @layer bridge-wasm @kind logic */
import type { AddedLamp } from '@rotp/game-data';
import { TILE_WORDS } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { MARK_FACTOR, PALETTE_COLORS, PALETTE_MASK, PALETTE_SHIFT, TILE_NUMBER } from './room-scene.constants';

const lampMark = ({ vram, cgram, tileBase }: AreaTiles, added: readonly AddedLamp[]): number => {
  let mark = 1;
  const add = (values: Uint16Array): void => {
    for (const value of values) mark = Math.imul(mark ^ value, MARK_FACTOR);
  };
  for (const word of new Set(added.flatMap(({ words }) => words.flat()))) {
    const drawn = tileBase + (word & TILE_NUMBER) * TILE_WORDS, colors = ((word >> PALETTE_SHIFT) & PALETTE_MASK) * PALETTE_COLORS;
    add(vram.subarray(drawn, drawn + TILE_WORDS));
    add(cgram.subarray(colors, colors + PALETTE_COLORS));
  }
  return mark;
};

export { lampMark };
