/* @layer bridge-wasm @kind logic */
import { floorPatterns } from './floor-patterns';
import type { FloorLayer, FloorPattern, TileBox } from './ground-spikes.type';

const patternFinder = (layer: FloorLayer): ((box: TileBox) => readonly FloorPattern[]) => {
  const known = new Map<string, readonly FloorPattern[]>();
  return (box) => {
    const key = Object.values(box).join(), found = known.get(key) ?? floorPatterns(layer, box);
    known.set(key, found);
    return found;
  };
};

export { patternFinder };
