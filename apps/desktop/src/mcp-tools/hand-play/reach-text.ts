/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { Point } from '@rotp/game-core';
import { standNear } from '@rotp/navigation';
import { BARRIER_STEP_PX, BARRIERS, LIES, NO_ROUTE } from './collect-drops.constants';
import type { DropRun } from './collect-drops.type';
import type { LiveScreen } from './hand-play.type';
import type { GroundDrop } from './live-drops.type';
import { pixelGap } from './pixel-gap';
import { walkField } from './walk-field';

const barriersBetween = ({ probe }: LiveScreen, from: Point, to: Point): string[] => {
  const count = Math.ceil(pixelGap(from, to) / BARRIER_STEP_PX);
  const refusals = Array.from({ length: count }, (_unused, index) => probe.refusalAt({
    x: Math.round(from.x + ((to.x - from.x) * index) / count),
    y: Math.round(from.y + ((to.y - from.y) * index) / count),
  }));
  return [...new Set(refusals.flatMap((refusal) => BARRIERS[refusal ?? ''] ?? []))];
};

const reachText = ({ core, live }: DropRun, { standAt }: GroundDrop): string => {
  const lies = LIES[live.probe.refusalAt(standAt) ?? ''];
  if (lies) return `${lies}, out of walking reach`;
  const near = standNear(walkField(live, devTeleport.playState(core).world), live.ground, standAt);
  const barriers = near ? barriersBetween(live, near.position, standAt) : [];
  return near && barriers.length > 0
    ? `out of walking reach: between it and ${near.position.x},${near.position.y}, the closest spot Link walks to, `
      + `there is ${barriers.join(' and ')}`
    : NO_ROUTE;
};

export { reachText };
