/* @layer renderer-app @kind logic */
import { nearNode } from '@rotp/navigation';
import type { WalkGround } from '@rotp/navigation';
import { TILE_PX, WALK_FRAME_BASE, WALK_FRAMES_PER_TILE } from '../hand-play.constants';
import { floorIndex } from './floor-index';
import { walkAim } from './walk-aim';
import { walkLegs } from './walk-legs';
import { EXACT_PX } from './walk.constants';
import type { WalkOrder, WalkPlan } from './walk.type';

const walkPlan = ({ live, point, floor }: WalkOrder, ground: WalkGround): WalkPlan | null => {
  const wanted = floorIndex(floor);
  const near = nearNode(ground, point, wanted) ?? nearNode(ground, point);
  if (!near) return null;
  const { node } = near;
  const path = ground.routes.pathTo(node);
  const gapX = Math.abs(node.at.x - point.x);
  const gapY = Math.abs(node.at.y - point.y);
  const isExact = near.distance > 0 && gapX <= EXACT_PX && gapY <= EXACT_PX && live.probe.refusalAt(point) === null;
  const legs = walkLegs(path);
  return {
    legs: isExact ? [...legs, { kind: 'walk', to: point }] : legs,
    near: isExact ? { node, distance: 0 } : near,
    aim: walkAim(live, node, gapX < TILE_PX && gapY < TILE_PX),
    limit: WALK_FRAME_BASE + WALK_FRAMES_PER_TILE * ground.routes.costOf(node),
  };
};

export { walkPlan };
