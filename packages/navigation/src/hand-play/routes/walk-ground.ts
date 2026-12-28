/* @layer bridge-wasm @kind logic */
import type { WalkField } from '@rotp/game-core';
import { UNROUTED, WALKS, WAY_OUT_KINDS } from './walk-routes.constants';
import { walkRoutes } from './walk-routes';
import type { NodeTest, WalkGround, WalkWayOut } from './walk-routes.type';

const walkGround = (field: WalkField, isBarred?: NodeTest): WalkGround => {
  const routes = walkRoutes(field, isBarred);
  const waysOut = field.nodes
    .filter((node) => routes.costOf(node) < UNROUTED)
    .flatMap((node): WalkWayOut[] => node.edges.flatMap((edge, direction) =>
      (WAY_OUT_KINDS.includes(edge.kind) ? [{ node, walk: WALKS[direction] ?? 'up', edge }] : [])));
  return { origin: field.origin, span: field.span, field, routes, waysOut };
};

export { walkGround };
