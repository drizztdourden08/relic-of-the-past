/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';
import { ROOM_SIDE } from './room-scene.constants';
import { roomEntryAt } from './room-entry-at';

const surroundPixels = (tiles: AreaTiles, surround: readonly number[]): number[] => {
  if (surround.length === 0) return [];
  const entryAt = roomEntryAt(tiles), wanted = new Set(surround);
  return Array.from({ length: ROOM_SIDE * ROOM_SIDE }, (_, pixel) => pixel).filter((pixel) => wanted.has(entryAt(pixel % ROOM_SIDE, Math.floor(pixel / ROOM_SIDE))));
};

export { surroundPixels };
