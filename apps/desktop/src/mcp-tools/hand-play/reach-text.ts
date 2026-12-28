/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { nearNode } from '@rotp/navigation';
import { BARRIER_STEP_PX, BARRIERS, LIES, NO_ROUTE, ONE_WAY } from './collect-drops.constants';
import type { DropRun } from './collect-drops.type';
import { TILE_PX } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import type { GroundDrop } from './live-drops.type';
import { pixelGap } from './pixel-gap';
import { floorIndex } from './walk/floor-index';
import { groundNow } from './walk/ground-now';

const barriersBetween = ({ probe }: LiveScreen, from: Point, to: Point): string[] => {
  const count = Math.ceil(pixelGap(from, to) / BARRIER_STEP_PX);
  const refusals = Array.from({ length: count }, (_unused, index) => probe.refusalAt({
    x: Math.round(from.x + ((to.x - from.x) * index) / count),
    y: Math.round(from.y + ((to.y - from.y) * index) / count),
  }));
  return [...new Set(refusals.flatMap((refusal) => BARRIERS[refusal ?? ''] ?? []))];
};

const reachText = ({ core, live }: DropRun, { standAt, floor }: GroundDrop): string => {
  const lies = LIES[live.probe.refusalAt(standAt) ?? ''];
  if (lies) return `${lies}, out of walking reach`;
  const ground = groundNow(core, live);
  const near = ground && nearNode(ground, standAt, floorIndex(floor));
  if (near && near.distance <= TILE_PX && ground.routes.pathTo(near.node).some(({ kind }) => kind !== 'step')) return ONE_WAY;
  const barriers = near ? barriersBetween(live, near.node.at, standAt) : [];
  return near && barriers.length > 0
    ? `out of walking reach: between it and ${near.node.at.x},${near.node.at.y}, the closest spot Link walks to, `
      + `there is ${barriers.join(' and ')}`
    : NO_ROUTE;
};

export { reachText };
