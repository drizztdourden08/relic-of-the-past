/* @layer bridge-wasm @kind logic */
import { valueAt } from './value-at';

const wayTo = ({ width, height }: { width: number; height: number }, far: number, isThere: (cell: number) => boolean): Uint8Array => {
  const ways = new Uint8Array(width * height);
  for (let cell = 0; cell < ways.length; cell += 1) ways[cell] = isThere(cell) ? 0 : far;
  const step = (cell: number, from: number): void => {
    const next = valueAt(ways, from) + 1;
    if (next < valueAt(ways, cell)) ways[cell] = next;
  };
  for (let cell = 0; cell < ways.length; cell += 1) {
    if (cell % width > 0) step(cell, cell - 1);
    if (cell >= width) step(cell, cell - width);
  }
  for (let cell = ways.length - 1; cell >= 0; cell -= 1) {
    if (cell % width < width - 1) step(cell, cell + 1);
    if (cell < ways.length - width) step(cell, cell + width);
  }
  return ways;
};

export { wayTo };
