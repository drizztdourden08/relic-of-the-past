/* @layer bridge-wasm @kind logic */
import { cellPixels } from './cell-pixels';
import { DIAGONAL_STEP, FRAMED, ROOM_SIDE } from './room-scene.constants';

const farFrom = (cells: Iterable<number>): Float32Array => {
  const framed = new Float32Array(FRAMED * FRAMED).fill(Infinity), place = (at: number): number => (Math.floor(at / ROOM_SIDE) + 1) * FRAMED + (at % ROOM_SIDE) + 1;
  for (const cell of cells) for (const at of cellPixels(cell)) framed[place(at)] = 0;
  const near = (at: number, step: number, cost: number): void => {
    const there = (framed[at + step] ?? Infinity) + cost;
    if (there < (framed[at] ?? Infinity)) framed[at] = there;
  };
  const pass = (at: number, way: number): void => {
    near(at, -way, 1);
    near(at, -way * FRAMED, 1);
    near(at, -way * (FRAMED + 1), DIAGONAL_STEP);
    near(at, -way * (FRAMED - 1), DIAGONAL_STEP);
  };
  const out = new Float32Array(ROOM_SIDE * ROOM_SIDE);
  for (let y = 0; y < ROOM_SIDE; y += 1) {
    const first = (y + 1) * FRAMED + 1;
    for (let at = first; at < first + ROOM_SIDE; at += 1) pass(at, 1);
  }
  for (let y = ROOM_SIDE - 1; y >= 0; y -= 1) {
    const first = (y + 1) * FRAMED + 1;
    for (let at = first + ROOM_SIDE - 1; at >= first; at -= 1) pass(at, -1);
    out.set(framed.subarray(first, first + ROOM_SIDE), y * ROOM_SIDE);
  }
  return out;
};

export { farFrom };
