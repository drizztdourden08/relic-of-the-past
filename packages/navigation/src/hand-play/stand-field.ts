/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import type { StandField, StandTest } from './hand-play.type';
import { gridSearch } from './grid-search';
import { inGrid } from './in-grid';
import { NO_PARENT } from './tile-path.constants';
import { tracePath } from './trace-path';

const standField = (open: StandTest, start: GridPos, span: number): StandField => {
  const indexOf = ({ row, col }: GridPos): number => row * span + col;
  const parents = gridSearch(open, indexOf(start), span);
  return {
    reaches: (tile) => inGrid(tile, span) && parents[indexOf(tile)] !== NO_PARENT,
    pathTo: (tile) => tracePath(parents, indexOf(tile), indexOf(start), span),
  };
};

export { standField };
