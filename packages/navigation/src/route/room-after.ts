/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { layoutsOf } from './layouts-of';
import { HOLES_TURNED, ONLY_STARS, ROOM_STATE } from './room-state.constants';
import type { SearchStep } from './search-run.type';

const roomAfter = (graph: AtlasGraph, { node, room }: SearchStep, to: number, passage: number): number => {
  if (graph.place[node] !== graph.place[to]) return ROOM_STATE.untouched;
  const layouts = layoutsOf(graph, passage);
  if (!layouts) return room;
  const turnsBack = graph.places[valueAt(graph.place, node)]?.layout === ONLY_STARS && layouts.includes(HOLES_TURNED);
  return turnsBack ? ROOM_STATE.untouched : ROOM_STATE.touched;
};

export { roomAfter };
