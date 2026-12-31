/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { SizedLand } from './snow-land.type';

const tileOfCell = ({ width, cols }: SizedLand, cell: number): number => Math.floor(Math.floor(cell / width) / TILE_PX) * cols + Math.floor((cell % width) / TILE_PX);

export { tileOfCell };
