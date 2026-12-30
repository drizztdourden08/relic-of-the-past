/* @layer bridge-wasm @kind logic */
import { FLAMES, ROOM_CELLS, TILE_NUMBER } from './room-scene.constants';

const hasFlame = (words: Uint16Array): boolean => {
  for (let cell = 0; cell < ROOM_CELLS * 2; cell += 1) if (FLAMES.has((words[cell] ?? 0) & TILE_NUMBER)) return true;
  return false;
};

export { hasFlame };
