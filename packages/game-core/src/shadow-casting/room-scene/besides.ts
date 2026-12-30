/* @layer bridge-wasm @kind logic */
import { ROOM_CELLS, ROOM_TILES } from './room-scene.constants';

const besides = (cell: number): number[] => {
  const col = cell % ROOM_TILES;
  return [col > 0 ? cell - 1 : -1, col < ROOM_TILES - 1 ? cell + 1 : -1, cell - ROOM_TILES, cell + ROOM_TILES]
    .filter((other) => other >= 0 && other < ROOM_CELLS);
};

export { besides };
