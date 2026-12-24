/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import { ARRIVE_PX } from './hand-play.constants';
import type { LiveScreen, Pad, WalkOutcome } from './hand-play.type';
import { pixelGap } from './pixel-gap';
import { walkPlan } from './walk-plan';
import { walkPoints } from './walk-points';

const walkToPoint = async (core: DevCore, pad: Pad, live: LiveScreen, point: Point): Promise<WalkOutcome> => {
  const from = devTeleport.playState(core).world;
  const plan = walkPlan(live, from, point);
  if (!plan) return { reason: 'no-path', frames: 0, heartsLost: 0, end: from, distance: pixelGap(from, point) };
  const walk = await walkPoints({ core, pad, points: plan.points, limit: plan.limit });
  const isNear = Math.abs(walk.end.x - point.x) <= ARRIVE_PX && Math.abs(walk.end.y - point.y) <= ARRIVE_PX;
  const reached = isNear ? 'arrived' : 'nearest';
  const reason = walk.stop ?? reached;
  return {
    reason,
    frames: walk.frames,
    end: walk.end,
    distance: pixelGap(walk.end, point),
    heartsLost: walk.heartsLost,
    ...(reason === 'nearest' ? { misfit: live.probe.refusalAt(point) } : {}),
    aim: plan.aim,
  };
};

export { walkToPoint };
