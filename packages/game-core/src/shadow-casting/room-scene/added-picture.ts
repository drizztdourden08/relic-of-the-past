/* @layer bridge-wasm @kind logic */
import { layTiles } from './lay-tiles';
import { BLACK_PIXEL, GLASS_CHANNELS, ROOM_SIDE } from './room-scene.constants';
import type { RoomWork } from './room-scene.type';
import { paintedLight } from './painted-light';
import { tileColors } from './tile-colors';

const addedPicture = ({ tiles, added, painted }: RoomWork, surround: readonly number[]): Uint8Array | null => {
  if (added.length + surround.length === 0 && !painted) return null;
  const out = new Uint8Array(ROOM_SIDE * ROOM_SIDE * GLASS_CHANNELS);
  if (painted) paintedLight(out, tiles, painted);
  for (const pixel of surround) out.set(BLACK_PIXEL, pixel * GLASS_CHANNELS);
  const colorsOf = tileColors(tiles);
  for (const lamp of added) layTiles(out, ROOM_SIDE, colorsOf, lamp);
  return out;
};

export { addedPicture };
