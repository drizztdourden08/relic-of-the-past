/* @layer bridge-wasm @kind logic */
import { ROOM_CELLS, ROOM_TILES } from './room-scene.constants';

const besides = (cell: number): number[] => {
  const col = cell % ROOM_TILES;
  return [col > 0 ? cell - 1 : -1, col < ROOM_TILES - 1 ? cell + 1 : -1, cell - ROOM_TILES, cell + ROOM_TILES]
    .filter((other) => other >= 0 && other < ROOM_CELLS);
};

const roomGroups = (isIn: (cell: number) => boolean): number[][] => {
  const seen = new Uint8Array(ROOM_CELLS);
  const groups: number[][] = [];
  for (let start = 0; start < ROOM_CELLS; start += 1) {
    if (seen[start] || !isIn(start)) continue;
    const group = [start];
    seen[start] = 1;
    for (const cell of group) {
      for (const other of besides(cell)) {
        if (seen[other] || !isIn(other)) continue;
        seen[other] = 1;
        group.push(other);
      }
    }
    groups.push(group);
  }
  return groups;
};

export { besides, roomGroups };
