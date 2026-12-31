/* @layer bridge-wasm @kind logic */
import { MARKED, THING_CELLS } from './water-ground.constants';

const eachBeside = (at: number, cols: number, call: (cell: number) => void): void => {
  const col = at % cols, from = col > 0 ? -1 : 0, to = col < cols - 1 ? 1 : 0;
  for (let down = -cols; down <= cols; down += cols) for (let side = from; side <= to; side += 1) call(at + down + side);
};

const smallThings = (depths: Uint8Array, cols: number): Uint8Array => {
  const marks = new Uint8Array(depths.length), seen = new Uint8Array(depths.length), cells = new Int32Array(depths.length);
  let count = 0;
  const take = (cell: number): void => {
    if (cell < 0 || cell >= depths.length || depths[cell] !== 0 || seen[cell] === 1) return;
    seen[cell] = 1;
    cells[count] = cell;
    count += 1;
  };
  const mark = (cell: number): void => { if (cell >= 0 && cell < marks.length) marks[cell] = MARKED; };
  for (let start = 0; start < depths.length; start += 1) {
    count = 0;
    take(start);
    for (let at = 0; at < count; at += 1) eachBeside(cells[at] ?? 0, cols, take);
    if (count > THING_CELLS) continue;
    for (let at = 0; at < count; at += 1) eachBeside(cells[at] ?? 0, cols, mark);
  }
  return marks;
};

export { smallThings };
