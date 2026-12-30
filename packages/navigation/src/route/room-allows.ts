/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph, AtlasPlace } from '../atlas';
import { layoutsOf } from './layouts-of';
import type { OpenTable } from './open-table.type';
import { HOLES_TURNED, ONLY_STARS, ROOM_STATE } from './room-state.constants';
import type { SearchStep } from './search-run.type';

const layoutNow = ({ layout: first }: AtlasPlace, { layout }: OpenTable, room: number): string | null => {
  if (room === ROOM_STATE.touched) return first === ONLY_STARS ? HOLES_TURNED : null;
  return room === ROOM_STATE.found ? layout : first;
};

const roomAllows = (graph: AtlasGraph, open: OpenTable, edge: number, { node, room }: SearchStep): boolean => {
  const here = valueAt(graph.place, node);
  const place = graph.places[here];
  if (!place || place.layout === null) return true;
  const layouts = layoutsOf(graph, valueAt(graph.passage, edge));
  const now = layoutNow(place, open, room);
  if (layouts) return now !== null && layouts.includes(now);
  const to = valueAt(graph.to, edge);
  if (graph.place[to] !== here) return true;
  const cell = valueAt(graph.cell, to);
  const isCovered = room === ROOM_STATE.found && open.covered.has(cell);
  return !isCovered && !(now?.endsWith(HOLES_TURNED) ? place.shuts : place.opens).has(cell);
};

export { roomAllows };
