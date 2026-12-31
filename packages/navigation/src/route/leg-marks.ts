/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { edgeBars } from './edge-bars';
import { heldKey } from './held-key';
import { COVERED_WAYS, COVERS } from './hidden-way.constants';
import { hiddenWayOf } from './hidden-way-of';
import { isHiddenNeed } from './is-hidden-need';
import type { LegMarks } from './leg-marks.type';
import { needsOfStep } from './needs-of-step';
import type { Possessions, RouteLeg } from './route.type';

const hiddenBehind = ({ exit }: RouteLeg, has: Possessions): string | undefined => {
  const { kind = '', needs = [] } = exit?.way ?? {};
  const isCovered = COVERED_WAYS.includes(kind);
  return needs.flatMap((need) => need.split('+')).find((need) => isHiddenNeed(need, has) || (isCovered && COVERS.includes(need)));
};

const legMarks = (graph: AtlasGraph, leg: RouteLeg, has: Possessions): LegMarks => {
  const { place: id, cells } = leg;
  const place = graph.places.find((candidate) => candidate.id === id);
  if (!place) return { free: 0, stops: [], hiddenAt: null, hiddenBy: null, key: null };
  const nodes = cells.map((cell) => valueAt(place.nodes, cell, -1));
  const asked = nodes.map((node, at) => {
    const before = nodes[at - 1];
    return [...needsOfStep(graph, node, 0), ...(before === undefined ? [] : edgeBars(graph, before, node, has))];
  });
  const secrets = [...asked.map((needs) => needs.find((need) => isHiddenNeed(need, has))), hiddenBehind(leg, has)];
  const hidden = secrets.findIndex((need) => need !== undefined);
  const stops = asked.flatMap((needs, at) => (needs.length > 0 ? [at] : []));
  return {
    free: stops[0] ?? cells.length,
    stops,
    hiddenAt: hidden < 0 ? null : hidden,
    hiddenBy: hidden < 0 ? null : hiddenWayOf(secrets[hidden] ?? ''),
    key: heldKey([...asked, (leg.exit?.way?.needs ?? []).flatMap((need) => need.split('+'))], has),
  };
};

export { legMarks };
