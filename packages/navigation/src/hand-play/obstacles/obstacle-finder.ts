/* @layer bridge-wasm @kind logic */
import { FLOORS } from '../exits/exits.constants';
import { UNROUTED } from '../routes/walk-routes.constants';
import { cellEntry } from './cell-entry';
import { cellRoutes } from './cell-routes';
import { SINGLE_KINDS } from './obstacles.constants';
import type { CellRoutes, ObstacleFinder, ObstacleQuery, WayBlocker } from './obstacles.type';

const keyOf = ({ kind, position }: WayBlocker): string => `${kind}:${position.x}:${position.y}`;

const isRun = (one: WayBlocker, other: WayBlocker | undefined): boolean =>
  other !== undefined && one.kind === other.kind && one.needs === other.needs
  && !SINGLE_KINDS.includes(one.kind);

const obstacleFinder = (query: ObstacleQuery): ObstacleFinder => {
  const { ground: { span } } = query;
  const size = span * span;
  const entryOf = cellEntry(query);
  let known: CellRoutes | null = null;
  const blockersOn = (goal: number, parents: Int32Array): WayBlocker[] => {
    const found = new Map<string, WayBlocker>();
    const path: number[] = [];
    for (let at = goal; at >= 0; at = parents[at] ?? -1) path.push(at);
    for (const index of path.reverse()) {
      const entry = entryOf(index < size ? 0 : 1, Math.floor((index % size) / span), index % span);
      entry?.blockers.forEach((blocker) => found.set(keyOf(blocker), blocker));
    }
    const all = [...found.values()];
    return all.filter((blocker, at) => !isRun(blocker, all[at - 1]));
  };
  return (goals) => {
    known ??= cellRoutes(query.ground, entryOf);
    const { costs, parents } = known;
    const spots = goals
      .filter(({ row, col }) => row >= 0 && col >= 0 && row < span && col < span)
      .flatMap(({ row, col }) => FLOORS.map((floor) => floor * size + row * span + col));
    const costOf = (index: number): number => costs[index] ?? UNROUTED;
    const [goal] = spots.filter((index) => costOf(index) < UNROUTED).sort((one, other) => costOf(one) - costOf(other));
    return goal === undefined ? null : blockersOn(goal, parents);
  };
};

export { obstacleFinder };
