/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph, AtlasPlace } from '../atlas';
import { layoutsOf } from './layouts-of';
import type { OpenTable } from './open-table.type';
import { HOLES_TURNED, ROOM_STATE } from './room-state.constants';
import type { SearchStep } from './search-run.type';

const layoutNow = (place: AtlasPlace, { layout }: OpenTable, room: number): string | null => {
  if (room === ROOM_STATE.touched) return null;
  return room === ROOM_STATE.found ? layout : place.layout;
};

const roomAllows = (graph: AtlasGraph, open: OpenTable, edge: number, { node, room }: SearchStep): boolean => {
  const layouts = layoutsOf(graph, valueAt(graph.passage, edge));
  if (!layouts && room === ROOM_STATE.untouched) return true;
  const [here, to] = [valueAt(graph.place, node), valueAt(graph.to, edge)];
  const place = graph.places[here];
  if (!place) return true;
  const now = layoutNow(place, open, room);
  if (layouts) return now !== null && layouts.includes(now);
  const isTurned = now === null || now.endsWith(HOLES_TURNED);
  return !isTurned || graph.place[to] !== here || !place.shuts.has(valueAt(graph.cell, to));
};

export { roomAllows };
