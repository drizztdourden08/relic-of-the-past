/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { doorNeed } from './door-need';
import { needsOfStep } from './needs-of-step';
import { SMALL_KEY } from './route.constants';
import type { FoundPath, Possessions } from './route.type';
import { valueOr } from './value-or';

const enoughKeys = (graph: AtlasGraph, { nodes, by }: FoundPath, { keys, openDoors, deeds }: Possessions): boolean => {
  if (deeds === true) return true;
  const palaceOf = new Map<string, number>();
  nodes.forEach((node, at) => needsOfStep(graph, node, valueAt(by, at)).forEach((need) => {
    const door = doorNeed(need);
    if (door && door.kind === SMALL_KEY && !openDoors.has(door.key)) palaceOf.set(door.key, door.palace);
  }));
  const locked = [...palaceOf.values()];
  return locked.every((palace) => locked.filter((other) => other === palace).length <= valueOr(keys, palace));
};

export { enoughKeys };
