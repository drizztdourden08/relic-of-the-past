/* @layer bridge-wasm @kind logic */
import type { WalkFloor, WalkNode } from '@rotp/game-core';
import type { WorldPoint } from '../hand-play.type';
import { UNROUTED } from './walk-routes.constants';
import type { NearNode, WalkGround } from './walk-routes.type';

const nearNode = ({ field, routes }: WalkGround, point: WorldPoint, floor?: WalkFloor): NearNode | null => {
  const isCloser = (node: WalkNode, gap: number, best: NearNode): boolean =>
    gap < best.distance || (gap === best.distance && routes.costOf(node) < routes.costOf(best.node));
  let best: NearNode | null = null;
  for (const node of field.nodes) {
    if (node.fell || routes.costOf(node) === UNROUTED || (floor !== undefined && node.floor !== floor)) continue;
    const distance = Math.round(Math.hypot(node.at.x - point.x, node.at.y - point.y));
    if (!best || isCloser(node, distance, best)) best = { node, distance };
  }
  return best;
};

export { nearNode };
