/* @layer bridge-wasm @kind logic */
import type { AddedLamp } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { FULL_CHANNEL, GLASS_CHANNELS, ROOM_SIDE } from './room-scene.constants';
import type { RoomWork } from './room-scene.type';
import { paintedLight } from './painted-light';
import { tileColors } from './tile-colors';

const layLamps = (out: Uint8Array, tiles: AreaTiles, added: readonly AddedLamp[]): void => {
  const colorsOf = tileColors(tiles);
  const lay = (word: number, left: number, top: number): void => {
    for (const { x, y, color } of colorsOf(word)) out.set([...color, FULL_CHANNEL], ((top + y) * ROOM_SIDE + left + x) * GLASS_CHANNELS);
  };
  for (const { words, left, top } of added) {
    for (const [row, line] of words.entries()) for (const [col, word] of line.entries()) lay(word, left + col * TILE_PX, top + row * TILE_PX);
  }
};

const addedPicture = ({ tiles, added, isLayerLight }: RoomWork): Uint8Array | null => {
  if (added.length === 0 && !isLayerLight) return null;
  const out = new Uint8Array(ROOM_SIDE * ROOM_SIDE * GLASS_CHANNELS);
  if (isLayerLight) paintedLight(out, tiles);
  layLamps(out, tiles, added);
  return out;
};

export { addedPicture };
