/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { passageBy } from './passage-by';
import type { FoundPath, OpenLeg, Route } from './route.type';

const newLeg = ({ places, place }: AtlasGraph, node: number, cell: number): OpenLeg => {
  const found = places[valueAt(place, node)];
  return { place: found ? found.id : '', cells: [cell], exit: null, jumps: [] };
};

const routeLegs = (graph: AtlasGraph, { nodes, by, cost }: FoundPath): Route => {
  const legs: OpenLeg[] = [];
  nodes.forEach((node, at) => {
    const passage = passageBy(graph, valueAt(by, at));
    const isJump = passage !== null && passage.kind === 'jump';
    const last = legs.at(-1);
    const cell = valueAt(graph.cell, node);
    if (last && (passage === null || isJump)) {
      if (isJump) last.jumps.push(last.cells.length);
      last.cells.push(cell);
      return;
    }
    if (last) last.exit = passage;
    legs.push(newLeg(graph, node, cell));
  });
  return { legs, cost };
};

export { routeLegs };
