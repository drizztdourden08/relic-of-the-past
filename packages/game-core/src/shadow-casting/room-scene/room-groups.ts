/* @layer bridge-wasm @kind logic */
import { besides } from './besides';
import { ROOM_CELLS } from './room-scene.constants';

const roomGroups = (isIn: (cell: number) => boolean): number[][] => {
  const isFree = Uint8Array.from({ length: ROOM_CELLS }, (_, cell) => (isIn(cell) ? 1 : 0));
  const take = (cell: number): boolean => {
    if (!isFree[cell]) return false;
    isFree[cell] = 0;
    return true;
  };
  const groups: number[][] = [];
  for (let start = 0; start < ROOM_CELLS; start += 1) {
    if (!take(start)) continue;
    const group = [start];
    for (const cell of group) group.push(...besides(cell).filter(take));
    groups.push(group);
  }
  return groups;
};

export { roomGroups };
