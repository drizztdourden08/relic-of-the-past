/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { openTable } from './open-table';
import type { FoundPath, RouteQuery } from './route.type';
import { searchMoves } from './search-moves';
import { searchTrail } from './search-trail';

const findPath = (graph: AtlasGraph, { from, targets, has }: RouteQuery): FoundPath | null => {
  const { reach, next, traceBack } = searchTrail(graph.count);
  const moves = searchMoves({ graph, open: openTable(graph, has), has, reach });
  const goal = new Set(targets);
  const isInDark = graph.places[valueAt(graph.place, from)]?.isDarkWorld === true;
  reach(isInDark && has.asLink === true ? from + graph.count : from, 0, -1, 0);
  for (let step = next(); step; step = next()) {
    if (goal.has(step.node)) return traceBack(step);
    for (const move of moves) move(step);
  }
  return null;
};

export { findPath };
