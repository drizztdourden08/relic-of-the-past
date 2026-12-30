/* @layer bridge-wasm @kind logic */
import type { RoomFix } from '../../shadow-casting-types';
import { ROOM_TILES } from './room-scene.constants';

const outsideCells = (isRoof: Uint8Array, { inside = [] }: RoomFix): Uint8Array => isRoof.map((roof, cell) => {
  const col = cell % ROOM_TILES, row = Math.floor(cell / ROOM_TILES);
  return inside.some(([left, top, cols, rows]) => col >= left && col < left + cols && row >= top && row < top + rows) ? 0 : roof;
});

export { outsideCells };
