/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { CellPlace, LandFacts } from './snow-land.type';

type Sized = Pick<LandFacts, 'width' | 'cols' | 'home'>;

const cellPlace = ({ width, home }: Sized, cell: number): CellPlace => {
  const x = cell % width, y = Math.floor(cell / width);
  return { cell, x, y, worldX: x + home[0], worldY: y + home[1] };
};

const tileOfCell = ({ width, cols }: Sized, cell: number): number => Math.floor(Math.floor(cell / width) / TILE_PX) * cols + Math.floor((cell % width) / TILE_PX);

export { cellPlace, tileOfCell };
