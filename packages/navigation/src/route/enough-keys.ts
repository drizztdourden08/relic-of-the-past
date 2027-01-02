/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import type { AtlasGraph } from '../atlas';
import { keyPalaceOf } from '../key-palace';
import { doorNeed } from './door-need';
import { lockKind } from './lock-kind';
import { needsOfStep } from './needs-of-step';
import { SMALL_KEY } from './route.constants';
import type { FoundPath, Possessions } from './route.type';
import { valueOr } from './value-or';

const enoughKeys = (graph: AtlasGraph, { nodes, by }: FoundPath, has: Possessions): boolean => {
  const { keys, openDoors, deeds } = has;
  if (deeds === true) return true;
  const palaceOf = new Map<string, number>();
  nodes.forEach((node, at) => needsOfStep(graph, node, valueAt(by, at)).forEach((need) => {
    const door = doorNeed(need);
    if (door && lockKind(door, has) === SMALL_KEY && !openDoors.has(door.key)) palaceOf.set(door.key, keyPalaceOf(door.palace));
  }));
  const locked = [...palaceOf.values()];
  return locked.every((palace) => locked.filter((other) => other === palace).length <= valueOr(keys, palace));
};

export { enoughKeys };
