/* @layer bridge-wasm @kind logic */
import type { GridPos, ScreenCrossing } from '@rotp/game-core';
import { LANE_BACKS, OVERWORLD_EDGE_ORIGIN, WALK_STEP } from './hand-play.constants';
import type { WalkDirection } from './hand-play.type';
import { isReached } from './is-reached';
import type { ExitPass } from './to-hand-exit.type';

const isLaneOpen = (tile: GridPos, walk: WalkDirection, { reachable, standTests }: ExitPass): boolean => {
  const step = WALK_STEP[walk];
  const lane = LANE_BACKS.map((back) => ({ row: tile.row - step.row * back, col: tile.col - step.col * back }));
  return lane.every(({ row, col }) => isReached(reachable, row, col))
    && lane.every((spot) => standTests.some((canStand) => canStand(spot)));
};

const laneTile = ({ origin, span, tile }: ScreenCrossing, walk: WalkDirection, pass: ExitPass): GridPos | null => {
  if (origin !== OVERWORLD_EDGE_ORIGIN || !span) return tile;
  const axis = WALK_STEP[walk].row === 0 ? 'row' : 'col';
  const count = Math.max(1, span.to - span.from);
  const lanes = Array.from({ length: count }, (_, at) => ({ ...tile, [axis]: span.from + at }))
    .sort((a, b) => Math.abs(a[axis] - tile[axis]) - Math.abs(b[axis] - tile[axis]));
  return lanes.find((lane) => isLaneOpen(lane, walk, pass)) ?? null;
};

export { laneTile };
