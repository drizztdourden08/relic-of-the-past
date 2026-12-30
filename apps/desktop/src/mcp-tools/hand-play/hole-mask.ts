/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import type { WalkDirection } from '@rotp/navigation';
import { buttonMask } from './direction-mask';
import type { CrossRequest } from './go-through.type';
import { HOLE_ORIGIN, LANE_SLACK_PX } from './hand-play.constants';
import { nearHole } from './near-hole';

const toward = (gap: number, back: WalkDirection, on: WalkDirection): WalkDirection[] => {
  if (Math.abs(gap) <= LANE_SLACK_PX) return [];
  return [gap < 0 ? back : on];
};

const holeMask = (request: CrossRequest, world: Point): number | null => {
  const { live, exit, walk } = request;
  if (exit.origin !== HOLE_ORIGIN || walk !== exit.walk) return null;
  const hole = nearHole(live, exit, world);
  if (hole === null) return null;
  return buttonMask(...toward(hole.x - world.x, 'left', 'right'), ...toward(hole.y - world.y, 'up', 'down'));
};

export { holeMask };
