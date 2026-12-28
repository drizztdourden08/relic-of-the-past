/* @layer bridge-wasm @kind logic */
import type { Whirlpool } from '@rotp/game-core';
import { overworldTarget } from '../../crossings/resolve-target';
import { GRID, TILE_PX, WALK_STEP } from '../hand-play.constants';
import type { WalkDirection } from '../hand-play.type';
import { UNROUTED } from '../routes/walk-routes.constants';
import { WHIRL_LANE_PX, WHIRL_REACH_PX, WHIRL_RISE_PX, WHIRL_WALKS } from './exits.constants';
import type { ExitApproach, ExitPass, ExitSource } from './exits.type';
import { handTarget } from './hand-target';
import { nearWhirlpool } from './near-whirlpool';
import { ringFronts } from './ring-fronts';

const walkInto = (from: Whirlpool['at'], { at }: Whirlpool): WalkDirection | null =>
  WHIRL_WALKS.find((walk) => {
    const step = WALK_STEP[walk];
    const down = at.y - WHIRL_RISE_PX - from.y;
    const right = at.x - from.x;
    const along = right * step.col + down * step.row;
    const aside = Math.abs(right * step.row) + Math.abs(down * step.col);
    return along > 0 && along <= WHIRL_REACH_PX && aside <= WHIRL_LANE_PX;
  }) ?? null;

const whirlApproach = (whirlpool: Whirlpool, { ground: { field, routes } }: ExitPass): ExitApproach | null => {
  const [best] = field.nodes
    .flatMap((stand) => {
      const walk = nearWhirlpool(stand.at, whirlpool) ? null : walkInto(stand.at, whirlpool);
      const steps = routes.costOf(stand);
      return walk && steps < UNROUTED ? [{ stand, walk, steps }] : [];
    })
    .sort((one, other) => one.steps - other.steps);
  return best ? { ...best, hops: routes.pathTo(best.stand).some(({ kind }) => kind === 'hop'), room: null } : null;
};

const whirlpoolSources = (pass: ExitPass): ExitSource[] => pass.whirlpools.flatMap((whirlpool, at): ExitSource[] => {
  const tile = {
    row: Math.floor((whirlpool.at.y - pass.origin.y) / TILE_PX),
    col: Math.floor((whirlpool.at.x - pass.origin.x) / TILE_PX),
  };
  if (tile.row < 0 || tile.col < 0 || tile.row >= GRID || tile.col >= GRID) return [];
  const { target, label } = overworldTarget(whirlpool.overworld);
  return [{
    id: `whirlpool:${at}`,
    kind: 'teleport',
    origin: 'warp-slot',
    side: null,
    walk: 'up',
    label,
    tile,
    target: handTarget(target),
    sameRoom: false,
    fronts: ringFronts(tile),
    goals: [tile],
    approach: () => whirlApproach(whirlpool, pass),
  }];
});

export { whirlpoolSources };
