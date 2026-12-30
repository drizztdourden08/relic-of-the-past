/* @layer bridge-wasm @kind logic */
import { besides } from './room-groups';
import { ROOM_CELLS } from './room-scene.constants';

const wallDepths = (isWall: Uint8Array): Uint8Array => {
  const depths = new Uint8Array(ROOM_CELLS);
  let edge = Array.from(isWall.keys()).filter((cell) => !isWall[cell]);
  for (let depth = 1; edge.length > 0 && depth < ROOM_CELLS; depth += 1) {
    const next: number[] = [];
    for (const cell of edge) {
      for (const other of besides(cell)) {
        if (!isWall[other] || depths[other]) continue;
        depths[other] = Math.min(255, depth);
        next.push(other);
      }
    }
    edge = next;
  }
  return depths;
};

export { wallDepths };
