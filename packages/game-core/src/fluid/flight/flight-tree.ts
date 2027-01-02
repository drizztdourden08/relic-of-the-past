/* @layer bridge-wasm @kind logic */
import { cellCost } from './cell-cost';
import { cellHeap } from './cell-heap';
import { CELL_STEPS } from './cell-steps.constants';
import { cellsBeside } from './cells-beside';
import type { FlightEnd, FlightTree, ScaleField } from './flight.type';

const flightTree = (field: ScaleField, target: FlightEnd): FlightTree => {
  const { scales, rooms, land } = field, costs = new Float64Array(scales.length).fill(Infinity), next = new Int32Array(scales.length).fill(-1);
  const prices = scales.map((scale, cell) => cellCost(scale, rooms[cell] ?? 0)), heap = cellHeap(costs), priceOf = (cell: number): number => prices[cell] ?? Infinity;
  const reach = (cell: number, cost: number, from: number): void => {
    if (cost >= (costs[cell] ?? 0)) return;
    costs[cell] = cost;
    next[cell] = from;
    heap.push(cell);
  };
  for (const { cell, aside } of cellsBeside(target, land)) reach(cell, priceOf(cell) === Infinity ? Infinity : aside, -1);
  for (let now = heap.pop(); now; now = heap.pop()) {
    const { cell, cost } = now;
    if (cost > (costs[cell] ?? 0)) continue;
    for (const [offset, length] of CELL_STEPS) reach(cell + offset, cost + (length * (priceOf(cell) + priceOf(cell + offset))) / 2, cell);
  }
  return { field, target, costs, next };
};

export { flightTree };
