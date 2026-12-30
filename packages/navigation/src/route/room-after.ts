/* @layer bridge-wasm @kind logic */
import type { AtlasGraph } from '../atlas';
import { layoutsOf } from './layouts-of';
import { ROOM_STATE } from './room-state.constants';
import type { SearchStep } from './search-run.type';

const roomAfter = (graph: AtlasGraph, { node, room }: SearchStep, to: number, passage: number): number => {
  if (graph.place[node] !== graph.place[to]) return ROOM_STATE.untouched;
  return layoutsOf(graph, passage) ? ROOM_STATE.touched : room;
};

export { roomAfter };
