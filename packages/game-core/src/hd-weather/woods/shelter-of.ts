/* @layer bridge-wasm @kind logic */
import { blurCells } from './blur-cells';
import { SHELTER_CELL, SHELTER_REACH } from './woods.constants';
import type { Shelter } from './woods.type';

const shelterOf = (rise: Uint8Array, width: number, height: number): Shelter => {
  const cols = Math.ceil(width / SHELTER_CELL), rows = Math.ceil(height / SHELTER_CELL), share = new Float32Array(cols * rows);
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) share[row * cols + col] = rise[(row * width + col) * SHELTER_CELL] ? 1 : 0;
  }
  const wide = blurCells(share, cols, SHELTER_REACH), cells = new Uint8Array(share.length);
  for (let cell = 0; cell < cells.length; cell += 1) cells[cell] = (wide[cell] ?? 0) * 255;
  return { cols, rows, cells };
};

export { shelterOf };
