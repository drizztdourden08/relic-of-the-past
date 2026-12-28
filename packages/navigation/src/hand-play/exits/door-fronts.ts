/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { STAND_SIDES, WALK_STEP } from '../hand-play.constants';
import type { WalkDirection } from '../hand-play.type';
import { FRONT_REACH } from './exits.constants';

const doorFronts = (tile: GridPos, walk: WalkDirection, reach: number = FRONT_REACH): GridPos[] => {
  const step = WALK_STEP[walk];
  return Array.from({ length: reach }, (_unused, at) => at + 1).flatMap((back) => STAND_SIDES.map((side) => ({
    row: tile.row - step.row * back + Math.abs(step.col) * side,
    col: tile.col - step.col * back + Math.abs(step.row) * side,
  })));
};

export { doorFronts };
