/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';

const eachInTile = (cell: number, { cols, width }: { cols: number; width: number }, visit: (at: number) => void): void => {
  const corner = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
  for (let row = 0; row < TILE_PX; row += 1) {
    for (let col = 0; col < TILE_PX; col += 1) visit(corner + row * width + col);
  }
};

export { eachInTile };
