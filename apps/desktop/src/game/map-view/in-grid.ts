/* @layer renderer-lib @kind logic */
import { MAP_SCREEN_CELLS } from '@rotp/game-data';
import type { CellPoint } from './map-view.type';

const inGrid = (index: number, perRow: number): CellPoint => ({
  x: (index % perRow) * MAP_SCREEN_CELLS,
  y: (Math.floor(index / perRow) % perRow) * MAP_SCREEN_CELLS,
});

export { inGrid };
