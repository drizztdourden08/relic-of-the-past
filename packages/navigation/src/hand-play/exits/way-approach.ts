/* @layer bridge-wasm @kind logic */
import type { WalkGround } from '../routes/walk-routes.type';
import type { ExitApproach, WayTest } from './exits.type';
import { standBefore } from './stand-before';

const wayApproach = (ground: WalkGround, takes: WayTest): ExitApproach | null => {
  const { routes, waysOut } = ground;
  const [best] = waysOut.filter(takes).sort((one, other) => routes.costOf(one.node) - routes.costOf(other.node));
  if (!best) return null;
  return {
    stand: standBefore(ground, best),
    walk: best.walk,
    steps: routes.costOf(best.node),
    hops: routes.pathTo(best.node).some(({ kind }) => kind === 'hop'),
    room: best.edge.room,
  };
};

export { wayApproach };
