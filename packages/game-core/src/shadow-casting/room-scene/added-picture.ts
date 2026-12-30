/* @layer bridge-wasm @kind logic */
import type { LaidTiles } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { BLACK_PIXEL, FULL_CHANNEL, GLASS_CHANNELS, ROOM_SIDE } from './room-scene.constants';
import type { RoomWork } from './room-scene.type';
import { paintedLight } from './painted-light';
import { tileColors } from './tile-colors';

const layTiles = (out: Uint8Array, tiles: AreaTiles, laid: readonly LaidTiles[]): void => {
  const colorsOf = tileColors(tiles);
  const lay = (word: number, left: number, top: number): void => {
    for (const { x, y, color } of colorsOf(word)) out.set([...color, FULL_CHANNEL], ((top + y) * ROOM_SIDE + left + x) * GLASS_CHANNELS);
  };
  for (const { words, left, top } of laid) {
    for (const [row, line] of words.entries()) for (const [col, word] of line.entries()) lay(word, left + col * TILE_PX, top + row * TILE_PX);
  }
};

const addedPicture = ({ tiles, added, fix: { isLayerLight = false, laid = [] } }: RoomWork, surround: readonly number[]): Uint8Array | null => {
  if (added.length + laid.length + surround.length === 0 && !isLayerLight) return null;
  const out = new Uint8Array(ROOM_SIDE * ROOM_SIDE * GLASS_CHANNELS);
  if (isLayerLight) paintedLight(out, tiles);
  for (const pixel of surround) out.set(BLACK_PIXEL, pixel * GLASS_CHANNELS);
  layTiles(out, tiles, laid);
  layTiles(out, tiles, added);
  return out;
};

export { addedPicture };
