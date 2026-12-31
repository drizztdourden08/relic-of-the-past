/* @layer bridge-wasm @kind logic */
import { cellsBeside } from './cells-beside';
import type { FlightEnd, FlightTree } from './flight.type';

const startCell = ({ field, costs }: FlightTree, start: FlightEnd): number => {
  let found = -1, least = Infinity;
  for (const { cell, aside } of cellsBeside(start, field.land)) {
    const cost = (costs[cell] ?? Infinity) + aside;
    if (cost >= least) continue;
    least = cost;
    found = cell;
  }
  return found;
};

export { startCell };
