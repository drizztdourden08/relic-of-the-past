/* @layer bridge-wasm @kind logic */
import type { AtlasGraph, AtlasPassage } from '../atlas';
import { BY_FLUTE, BY_MIRROR } from './route.constants';
import type { FoundPath, Route, RouteLeg } from './route.type';

const passageOf = ({ passages }: AtlasGraph, by: number): AtlasPassage | null => {
  if (by === BY_MIRROR) return { kind: 'mirror', way: null };
  if (by === BY_FLUTE) return { kind: 'flute', way: null };
  return by > 0 ? passages[by] ?? null : null;
};

const routeLegs = (graph: AtlasGraph, { nodes, by, cost }: FoundPath): Route => {
  const legs: (Omit<RouteLeg, 'cells' | 'jumps'> & { cells: number[]; jumps: number[] })[] = [];
  nodes.forEach((node, at) => {
    const passage = passageOf(graph, by[at] ?? 0);
    const isJump = passage?.kind === 'jump';
    const last = legs.at(-1);
    const cell = graph.cell[node] ?? 0;
    if (last && (passage === null || isJump)) {
      if (isJump) last.jumps.push(last.cells.length);
      last.cells.push(cell);
      return;
    }
    if (last) last.exit = passage;
    legs.push({ place: graph.places[graph.place[node] ?? 0]?.id ?? '', cells: [cell], exit: null, jumps: [] });
  });
  return { legs, cost };
};

export { routeLegs };
