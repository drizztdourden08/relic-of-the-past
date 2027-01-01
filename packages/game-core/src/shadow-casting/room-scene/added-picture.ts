/* @layer bridge-wasm @kind logic */
import { layTiles } from './lay-tiles';
import { BLACK_PIXEL, DOOR_FLOOR_MARK, FULL_CHANNEL, GLASS_CHANNELS, ROOM_SIDE } from './room-scene.constants';
import type { RoomWork, TilePixel } from './room-scene.type';
import { paintedLight } from './painted-light';
import { tileColors } from './tile-colors';

const addedPicture = ({ tiles, added, painted }: RoomWork, { surround, floor, posts, edges }: { edges: ReadonlyMap<number, TilePixel['color']>; surround: readonly number[]; floor: readonly TilePixel[]; posts: readonly TilePixel[] }): Uint8Array | null => {
  if (added.length + surround.length + floor.length + posts.length + edges.size === 0 && !painted) return null;
  const out = new Uint8Array(ROOM_SIDE * ROOM_SIDE * GLASS_CHANNELS);
  for (const { x, y, color } of [...floor, ...posts]) out.set([...color, FULL_CHANNEL], (y * ROOM_SIDE + x) * GLASS_CHANNELS);
  for (const [pixel, color] of edges) out.set([...color, DOOR_FLOOR_MARK], pixel * GLASS_CHANNELS);
  if (painted) paintedLight(out, tiles, painted);
  for (const pixel of surround) out.set(BLACK_PIXEL, pixel * GLASS_CHANNELS);
  const colorsOf = tileColors(tiles);
  for (const lamp of added) layTiles(out, ROOM_SIDE, colorsOf, lamp);
  return out;
};

export { addedPicture };
