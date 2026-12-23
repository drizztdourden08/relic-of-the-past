/* @layer bridge-wasm @kind logic */
import type { GridPos, ReachState, ScreenCrossing } from '@rotp/game-core';
import {
  HALF_ROOM, SIDE_WALK, SOUTH_STAIR_BAND, STAIR_ORIGIN, STAND_RING,
} from './hand-play.constants';
import type { WalkDirection } from './hand-play.type';
import { nearestReached } from './nearest-reached';

const toward = (from: GridPos, to: GridPos): WalkDirection | null => {
  const rows = to.row - from.row;
  const cols = to.col - from.col;
  if (rows === 0 && cols === 0) return null;
  if (Math.abs(rows) >= Math.abs(cols)) return rows < 0 ? 'up' : 'down';
  return cols < 0 ? 'left' : 'right';
};

const exitWalk = (crossing: ScreenCrossing, reachable: readonly ReachState[][]): WalkDirection => {
  const bySide = crossing.side ? SIDE_WALK[crossing.side] : undefined;
  if (bySide) return bySide;
  if (crossing.origin === STAIR_ORIGIN) return crossing.tile.row % HALF_ROOM >= SOUTH_STAIR_BAND ? 'down' : 'up';
  const near = nearestReached(reachable, crossing.tile, STAND_RING);
  return (near ? toward(near, crossing.tile) : null) ?? 'up';
};

export { exitWalk };
