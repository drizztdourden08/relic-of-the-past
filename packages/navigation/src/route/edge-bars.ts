/* @layer bridge-wasm @kind logic */
import type { AtlasGraph } from '../atlas';
import { doorNeed } from './door-need';
import { edgeNeeds } from './edge-needs';
import { ONE_SIDED, SWIM } from './route.constants';
import type { Possessions } from './route.type';

const standsShut = (need: string, { openDoors }: Possessions): boolean => {
  const door = doorNeed(need);
  return door ? door.kind !== ONE_SIDED && !openDoors.has(door.key) : need !== SWIM;
};

const edgeBars = (graph: AtlasGraph, from: number, to: number, has: Possessions): string[] =>
  edgeNeeds(graph, from, to).filter((need) => standsShut(need, has));

export { edgeBars };
