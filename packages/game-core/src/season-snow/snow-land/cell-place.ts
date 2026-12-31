/* @layer bridge-wasm @kind logic */
import type { CellPlace, SizedLand } from './snow-land.type';

const cellPlace = ({ width, home }: SizedLand, cell: number): CellPlace => {
  const x = cell % width, y = Math.floor(cell / width);
  return { cell, x, y, worldX: x + home[0], worldY: y + home[1] };
};

export { cellPlace };
