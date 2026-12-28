/* @layer bridge-wasm @kind logic */
import type { WalkFloor, WalkNode } from '@rotp/game-core';
import { NEIGHBOUR_STEPS } from '../hand-play.constants';
import { UNROUTED } from '../routes/walk-routes.constants';
import type { WalkGround } from '../routes/walk-routes.type';
import { FLOOR_CHANGE_CELLS, FLOOR_CHANGE_COST } from './obstacles.constants';
import type { CellRoutes, CellTest } from './obstacles.type';

const startNodes = ({ field, routes, span }: WalkGround): WalkNode[] => field.nodes.filter((node) =>
  !node.fell && routes.costOf(node) < UNROUTED && node.row >= 0 && node.col >= 0 && node.row < span && node.col < span);

const cellRoutes = (ground: WalkGround, entryOf: CellTest): CellRoutes => {
  const { field, span } = ground;
  const size = span * span;
  const costs = new Array<number>(size * 2).fill(UNROUTED);
  const parents = new Int32Array(size * 2).fill(-1);
  const lanes: number[][] = [[]];
  const reach = (index: number, cost: number, parent: number): void => {
    if (cost >= (costs[index] ?? 0)) return;
    costs[index] = cost;
    parents[index] = parent;
    (lanes[cost] ??= []).push(index);
  };
  const spread = (index: number, cost: number): void => {
    const floor: WalkFloor = index < size ? 0 : 1;
    const row = Math.floor((index % size) / span);
    const col = index % span;
    for (const [down, right] of NEIGHBOUR_STEPS) {
      const next = { row: row + down, col: col + right };
      if (next.row < 0 || next.col < 0 || next.row >= span || next.col >= span) continue;
      const entry = entryOf(floor, next.row, next.col);
      if (entry) reach(floor * size + next.row * span + next.col, cost + entry.cost, index);
    }
    const other = (index + size) % (size * 2);
    if (FLOOR_CHANGE_CELLS.includes(field.cellAt(floor, row, col))) reach(other, cost + FLOOR_CHANGE_COST, index);
  };
  for (const { floor, row, col } of startNodes(ground)) reach(floor * size + row * span + col, 0, -1);
  for (let cost = 0; cost < lanes.length; cost += 1) {
    for (const index of lanes[cost] ?? []) if (costs[index] === cost) spread(index, cost);
  }
  return { costs, parents };
};

export { cellRoutes };
