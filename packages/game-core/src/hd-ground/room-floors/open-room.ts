/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { KIND } from '../ground-kinds/ground-kinds.constants';
import { createPairs, SURFACE_BYTES } from '../ground-surfaces';
import type { GroundParts } from '../ground-surfaces';
import { floorLands } from './floor-lands';
import { ROOM_COLS } from './room-floors.constants';
import type { RoomDraft, RoomPictures } from './room-floors.type';

const openRoom = ({ cells, inks }: RoomPictures, parts: GroundParts): RoomDraft => {
  const width = ROOM_COLS * TILE_PX, pixels = width * width, floors = floorLands(inks.values());
  const surface = { bytes: new Uint8Array(pixels * SURFACE_BYTES), pairs: createPairs(), parts, floors, hasDry: false, hasSand: floors.some(({ isSand }) => isSand), growth: null };
  const entries = new Uint8Array(pixels);
  return { cells, inks, width, height: width, kinds: new Uint8Array(pixels).fill(KIND.solid), entries, clean: entries, wallInks: entries, hasSpikes: false, surface };
};

export { openRoom };
