/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { GRID } from './hand-play.constants';
import type { StandField, StandTest } from './hand-play.type';
import { gridSearch } from './grid-search';
import { inGrid } from './in-grid';
import { NO_GOAL, NO_PARENT } from './tile-path.constants';
import { tracePath } from './trace-path';

const standField = (open: StandTest, start: GridPos): StandField => {
  const startIndex = start.row * GRID + start.col;
  const parents = gridSearch(open, startIndex, NO_GOAL);
  const indexOf = ({ row, col }: GridPos): number => row * GRID + col;
  return {
    reaches: (tile) => inGrid(tile) && parents[indexOf(tile)] !== NO_PARENT,
    pathTo: (tile) => tracePath(parents, indexOf(tile), startIndex),
  };
};

export { standField };
