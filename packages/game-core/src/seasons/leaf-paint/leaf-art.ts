/* @layer bridge-wasm @kind logic */
import { CELL_STEPS, DRAWN_ROWS } from './leaf-paint.constants';

const leafArt = (): string => DRAWN_ROWS.map((rows) => {
  const cells = rows.replaceAll(' ', '').split('').map(Number);
  return `${cells.reduce((sum, cell, at) => sum + cell * CELL_STEPS ** at, 0)}u`;
}).join(', ');

export { leafArt };
