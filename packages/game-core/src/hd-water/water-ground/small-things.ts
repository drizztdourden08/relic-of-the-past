/* @layer bridge-wasm @kind logic */
import { MARKED, THING_CELLS } from './water-ground.constants';

const besides = (at: number, cols: number): number[] => {
  const col = at % cols, sides = [col > 0 ? -1 : 0, 0, col < cols - 1 ? 1 : 0];
  return [-cols, 0, cols].flatMap((down) => sides.map((side) => at + down + side));
};

const thingFrom = (start: number, depths: Uint8Array, cols: number, seen: Set<number>): number[] => {
  const cells: number[] = [], open = [start];
  seen.add(start);
  for (let cell = open.pop(); cell !== undefined; cell = open.pop()) {
    cells.push(cell);
    const fresh = besides(cell, cols).filter((beside) => depths[beside] === 0 && !seen.has(beside));
    for (const beside of fresh) seen.add(beside);
    open.push(...fresh);
  }
  return cells;
};

const thingsIn = (depths: Uint8Array, cols: number): number[][] => {
  const seen = new Set<number>();
  return [...depths.keys()].flatMap((start) => (depths[start] === 0 && !seen.has(start) ? [thingFrom(start, depths, cols, seen)] : []));
};

const smallThings = (depths: Uint8Array, cols: number): Uint8Array => {
  const marks = new Uint8Array(depths.length);
  const around = thingsIn(depths, cols).filter((cells) => cells.length <= THING_CELLS).flat().flatMap((cell) => besides(cell, cols));
  for (const cell of around) if (cell >= 0 && cell < marks.length) marks[cell] = MARKED;
  return marks;
};

export { smallThings };
