/* @layer bridge-wasm @kind logic */
import { cellsBeside } from './cells-beside';

const nearestWall = (cols: number, walls: Uint8Array, isKnown: (cell: number) => boolean): Int32Array => {
  const from = Int32Array.from(walls, (wall, cell) => (wall === 1 && isKnown(cell) ? cell : -1));
  const queue = [...from].filter((cell) => cell >= 0);
  for (const cell of queue) {
    for (const next of cellsBeside(cell, cols, walls.length)) {
      if (from[next] !== -1 || walls[next] !== 1) continue;
      from[next] = from[cell] ?? -1;
      queue.push(next);
    }
  }
  return from;
};

export { nearestWall };
