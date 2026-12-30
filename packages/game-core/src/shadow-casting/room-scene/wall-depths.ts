/* @layer bridge-wasm @kind logic */
import { besides } from './besides';
import { DEEPEST_WALL, ROOM_CELLS } from './room-scene.constants';

const wallDepths = (isWall: Uint8Array): Uint8Array => {
  const depths = new Uint8Array(ROOM_CELLS);
  const isNew = (cell: number): boolean => isWall[cell] === 1 && depths[cell] === 0;
  let edge = Array.from(isWall.keys()).filter((cell) => !isWall[cell]);
  for (let depth = 1; edge.length > 0; depth += 1) {
    const next = new Set(edge.flatMap((cell) => besides(cell).filter(isNew)));
    for (const cell of next) depths[cell] = Math.min(DEEPEST_WALL, depth);
    edge = [...next];
  }
  return depths;
};

export { wallDepths };
