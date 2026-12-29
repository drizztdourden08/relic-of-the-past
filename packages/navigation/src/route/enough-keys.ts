/* @layer bridge-wasm @kind logic */
import type { AtlasGraph } from '../atlas';
import { isDoorNeed, readDoorNeed } from './door-need';
import { SMALL_KEY } from './route.constants';
import type { FoundPath, Possessions } from './route.type';

const enoughKeys = (graph: AtlasGraph, { nodes, by }: FoundPath, { keys, openDoors, deeds }: Possessions): boolean => {
  if (deeds === true) return true;
  const spent = new Map<number, Set<string>>();
  nodes.forEach((node, at) => {
    const passage = by[at] ?? 0;
    const names = [graph.needs[graph.need[node] ?? 0] ?? '', ...(passage > 0 ? graph.passages[passage]?.way?.needs ?? [] : [])];
    for (const name of names.flatMap((joined) => joined.split('+')).filter(isDoorNeed)) {
      const { key, palace, kind } = readDoorNeed(name);
      if (kind === SMALL_KEY && !openDoors.has(key)) spent.set(palace, (spent.get(palace) ?? new Set()).add(key));
    }
  });
  return [...spent].every(([palace, doors]) => doors.size <= (keys.get(palace) ?? 0));
};

export { enoughKeys };
