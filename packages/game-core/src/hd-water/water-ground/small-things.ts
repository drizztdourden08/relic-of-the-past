/* @layer bridge-wasm @kind logic */
import { MARKED, THING_CELLS } from './water-ground.constants';

const besides = (at: number, cols: number): number[] => {
  const col = at % cols, sides = [col > 0 ? -1 : 0, 0, col < cols - 1 ? 1 : 0];
  return [-cols, 0, cols].flatMap((down) => sides.map((side) => at + down + side));
};

const thingFrom = (start: number, depths: Uint8Array, cols: number, seen: Set<number>): number[] => {
  const cells = [start];
  seen.add(start);
  for (let at = 0; at < cells.length; at += 1) {
    for (const beside of besides(cells[at] ?? start, cols)) {
      if (depths[beside] !== 0 || seen.has(beside)) continue;
      seen.add(beside);
      cells.push(beside);
    }
  }
  return cells;
};

const smallThings = (depths: Uint8Array, cols: number): Uint8Array => {
  const marks = new Uint8Array(depths.length), seen = new Set<number>();
  for (const [start, depth] of depths.entries()) {
    if (depth > 0 || seen.has(start)) continue;
    const cells = thingFrom(start, depths, cols, seen);
    if (cells.length <= THING_CELLS) for (const cell of cells) for (const beside of besides(cell, cols)) if (beside >= 0 && beside < marks.length) marks[beside] = MARKED;
  }
  return marks;
};

export { smallThings };
