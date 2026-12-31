/* @layer bridge-wasm @kind logic */
import { roomGroups } from './room-groups';
import { LARGEST_OPENING, ROOM_TILES } from './room-scene.constants';

const isInside = (cell: number): boolean => {
  const col = cell % ROOM_TILES, row = Math.floor(cell / ROOM_TILES);
  return col > 0 && row > 0 && col < ROOM_TILES - 1 && row < ROOM_TILES - 1;
};

const openingCells = (isRoof: Uint8Array): number[][] =>
  roomGroups((cell) => isRoof[cell] === 1).filter((group) => group.length <= LARGEST_OPENING && group.every(isInside));

export { openingCells };
