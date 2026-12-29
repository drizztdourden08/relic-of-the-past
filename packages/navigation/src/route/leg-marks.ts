/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { isHiddenNeed } from './is-hidden-need';
import type { LegMarks } from './leg-marks.type';
import { needsOfStep } from './needs-of-step';
import type { Possessions, RouteLeg } from './route.type';

const legMarks = (graph: AtlasGraph, { place: id, cells, exit }: RouteLeg, has: Possessions): LegMarks => {
  const place = graph.places.find((candidate) => candidate.id === id);
  if (!place) return { free: 0, hiddenAt: null };
  const asked = cells.map((cell) => needsOfStep(graph, valueAt(place.nodes, cell, -1), 0));
  const isHidden = (needs: readonly string[]): boolean => needs.some((need) => isHiddenNeed(need, has));
  const [blocked, hidden] = [asked.findIndex((needs) => needs.length > 0), asked.findIndex(isHidden)];
  const behindExit = isHidden(exit?.way?.needs ?? []) ? cells.length : null;
  return { free: blocked < 0 ? cells.length : blocked, hiddenAt: hidden < 0 ? behindExit : hidden };
};

export { legMarks };
