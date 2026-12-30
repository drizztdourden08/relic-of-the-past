/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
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
  if (!place) return { free: 0, hiddenAt: null, hiddenBy: null };
  const asked = cells.map((cell) => needsOfStep(graph, valueAt(place.nodes, cell, -1), 0));
  const secrets = [...asked.map((needs) => needs.find((need) => isHiddenNeed(need, has))), hiddenBehind(leg, has)];
  const hidden = secrets.findIndex((need) => need !== undefined);
  const blocked = asked.findIndex((needs) => needs.length > 0);
  return {
    free: blocked < 0 ? cells.length : blocked,
    hiddenAt: hidden < 0 ? null : hidden,
    hiddenBy: hidden < 0 ? null : hiddenWayOf(secrets[hidden] ?? ''),
  };
};

export { legMarks };
