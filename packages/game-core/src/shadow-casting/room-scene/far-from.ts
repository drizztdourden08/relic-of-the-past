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
  const last = ROOM_SIDE * ROOM_SIDE - 1;
  for (let at = 0; at <= last; at += 1) pass(place(at), 1);
  for (let at = last; at >= 0; at -= 1) pass(place(at), -1);
  return Float32Array.from({ length: last + 1 }, (_, at) => framed[place(at)] ?? Infinity);
};

export { farFrom };
