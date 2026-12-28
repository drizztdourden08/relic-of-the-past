/* @layer bridge-wasm @kind logic */
import type { WalkField, WalkFloor, WalkNode } from '@rotp/game-core';
import { nodeFinder } from './node-finder';
import { routeCosts } from './route-costs';
import { UNROUTED } from './walk-routes.constants';
import type { NodeTest, WalkRoutes, WalkStep } from './walk-routes.type';

const walkRoutes = (field: WalkField, isBarred: NodeTest = () => false): WalkRoutes => {
  const { costs, steps } = routeCosts(field, isBarred);
  const find = nodeFinder(field);
  const costOf = ({ index }: WalkNode): number => costs[index] ?? UNROUTED;
  const reachedAt = (row: number, col: number, floor: WalkFloor): WalkNode | null => {
    const node = find(row, col, floor);
    return node && costOf(node) < UNROUTED ? node : null;
  };
  return {
    costOf,
    pathTo: (node) => {
      const path: WalkStep[] = [];
      for (let step = steps[node.index]; step; step = steps[step.from.index]) path.push(step);
      return path.reverse();
    },
    nodeAt: (row, col, floor) => {
      if (floor !== undefined) return reachedAt(row, col, floor);
      const upper = reachedAt(row, col, 0);
      const lower = reachedAt(row, col, 1);
      if (!upper || !lower) return upper ?? lower;
      return costOf(lower) < costOf(upper) ? lower : upper;
    },
  };
};

export { walkRoutes };
