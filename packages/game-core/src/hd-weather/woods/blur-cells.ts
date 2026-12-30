/* @layer bridge-wasm @kind logic */
import { BLUR_ROUNDS } from './woods.constants';

const slide = (from: Float32Array, line: { start: number; step: number; count: number }, reach: number, out: Float32Array): void => {
  const { start, step, count } = line;
  const last = count - 1, first = from[start] ?? 0;
  let sum = first * (reach + 1);
  for (let off = 1; off <= reach; off += 1) sum += from[start + Math.min(last, off) * step] ?? 0;
  for (let place = 0; place < count; place += 1) {
    out[start + place * step] = sum / (reach * 2 + 1);
    sum += (from[start + Math.min(last, place + reach + 1) * step] ?? 0) - (from[start + Math.max(0, place - reach) * step] ?? 0);
  }
};

const blurCells = (cells: Float32Array, cols: number, reach: number): Float32Array => {
  const rows = cells.length / cols;
  let now = cells;
  for (let round = 0; round < BLUR_ROUNDS; round += 1) {
    const across = new Float32Array(cells.length), down = new Float32Array(cells.length);
    for (let row = 0; row < rows; row += 1) slide(now, { start: row * cols, step: 1, count: cols }, reach, across);
    for (let col = 0; col < cols; col += 1) slide(across, { start: col, step: cols, count: rows }, reach, down);
    now = down;
  }
  return now;
};

export { blurCells };
