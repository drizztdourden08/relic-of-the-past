/* @layer bridge-wasm @kind logic */
import type { AddedLamp } from '@rotp/game-data';
import { TILE_PX } from '../area-tiles';
import { FULL_CHANNEL, GLASS_CHANNELS } from './room-scene.constants';
import type { TileColors } from './room-scene.type';

const layTiles = (out: Uint8Array, side: number, colorsOf: TileColors, { words, left, top }: Pick<AddedLamp, 'words' | 'left' | 'top'>): void => {
  const lay = (word: number, atX: number, atY: number): void => {
    for (const { x, y, color } of colorsOf(word)) out.set([...color, FULL_CHANNEL], ((atY + y) * side + atX + x) * GLASS_CHANNELS);
  };
  for (const [row, line] of words.entries()) for (const [col, word] of line.entries()) lay(word, left + col * TILE_PX, top + row * TILE_PX);
};

export { layTiles };
