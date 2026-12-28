/* @layer bridge-wasm @kind logic */
import type { WalkField } from '@rotp/game-core';
import { EDGE_COST, SWIM_COST, UNROUTED, WALKS } from './walk-routes.constants';
import type { NodeTest, RouteCosts, WalkStep } from './walk-routes.type';

const routeCosts = ({ nodes }: WalkField, isBarred: NodeTest): RouteCosts => {
  const costs = nodes.map(() => UNROUTED);
  const steps: (WalkStep | undefined)[] = nodes.map(() => undefined);
  const lanes: number[][] = [[0]];
  costs[0] = 0;
  const visit = (index: number, cost: number): void => {
    const from = nodes[index];
    if (!from || costs[index] !== cost) return;
    from.edges.forEach(({ kind, to }, direction) => {
      const next = to === null ? undefined : nodes[to];
      const step = EDGE_COST[kind];
      if (!next || step === undefined || isBarred(next)) return;
      const reached = cost + step * (next.swims ? SWIM_COST : 1);
      if (reached >= (costs[next.index] ?? 0)) return;
      costs[next.index] = reached;
      steps[next.index] = { from, to: next, walk: WALKS[direction] ?? 'up', kind };
      (lanes[reached] ??= []).push(next.index);
    });
  };
  for (let cost = 0; cost < lanes.length; cost += 1) {
    for (const index of lanes[cost] ?? []) visit(index, cost);
  }
  return { costs, steps };
};

export { routeCosts };
