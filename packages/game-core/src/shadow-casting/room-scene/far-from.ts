/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { DIAGONAL_STEP, ROOM_SIDE, ROOM_TILES } from './room-scene.constants';

const farFrom = (cells: Iterable<number>): Float32Array => {
  const far = new Float32Array(ROOM_SIDE * ROOM_SIDE).fill(Infinity);
  for (const cell of cells) {
    const start = Math.floor(cell / ROOM_TILES) * TILE_PX * ROOM_SIDE + (cell % ROOM_TILES) * TILE_PX;
    for (let row = start; row < start + TILE_PX * ROOM_SIDE; row += ROOM_SIDE) far.fill(0, row, row + TILE_PX);
  }
  const pass = (from: number, step: number): void => {
    for (let at = from; at >= 0 && at < far.length; at += step) {
      const x = at % ROOM_SIDE, isFirst = x === (step > 0 ? 0 : ROOM_SIDE - 1), isLast = x === (step > 0 ? ROOM_SIDE - 1 : 0);
      const beside = isFirst ? Infinity : (far[at - step] ?? Infinity) + 1, above = (far[at - step * ROOM_SIDE] ?? Infinity) + 1;
      const corner = Math.min(isFirst ? Infinity : far[at - step * (ROOM_SIDE + 1)] ?? Infinity, isLast ? Infinity : far[at - step * (ROOM_SIDE - 1)] ?? Infinity) + DIAGONAL_STEP;
      far[at] = Math.min(far[at] ?? Infinity, beside, above, corner);
    }
  };
  pass(0, 1);
  pass(far.length - 1, -1);
  return far;
};

export { farFrom };
