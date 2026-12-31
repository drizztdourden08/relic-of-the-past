/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { edgeNeeds } from './edge-needs';
import type { LegWork } from './leg-work.type';
import { needPartMet } from './need-part-met';
import { needsOfStep } from './needs-of-step';
import type { Possessions, RouteLeg } from './route.type';

const legWork = (graph: AtlasGraph, { place: id, cells, exit }: RouteLeg, has: Possessions): LegWork => {
  const place = graph.places.find((candidate) => candidate.id === id);
  if (!place) return { at: null, needs: [], by: [] };
  const nodes = cells.map((cell) => valueAt(place.nodes, cell, -1));
  const asked = nodes.map((node, at) => {
    const before = nodes[at - 1];
    return [...needsOfStep(graph, node, 0), ...(before === undefined ? [] : edgeNeeds(graph, before, node))];
  });
  const unmet = [...asked, (exit?.way?.needs ?? []).flatMap((need) => need.split('+'))]
    .map((needs) => needs.filter((need) => !needPartMet(need, has)));
  const at = unmet.findIndex((needs) => needs.length > 0);
  return { at: at < 0 ? null : at, needs: unmet.flat(), by: unmet[at] ?? [] };
};

export { legWork };
