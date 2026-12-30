/* @layer bridge-wasm @kind logic */
import { blurCells } from './blur-cells';
import { CROWN_CELL, WIDE_CELLS } from './woods.constants';
import type { Shelter } from './woods.type';

const shelterOf = (rise: Uint8Array, width: number, height: number): Shelter => {
  const cols = Math.ceil(width / CROWN_CELL), rows = Math.ceil(height / CROWN_CELL), share = new Float32Array(cols * rows);
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) share[row * cols + col] = rise[(row * width + col) * CROWN_CELL] ? 1 : 0;
  }
  const wide = blurCells(share, cols, WIDE_CELLS), cells = new Uint8Array(share.length);
  for (let cell = 0; cell < cells.length; cell += 1) cells[cell] = (wide[cell] ?? 0) * 255;
  return { cols, rows, cells };
};

export { shelterOf };
