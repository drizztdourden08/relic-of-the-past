/* @layer bridge-wasm @kind logic */
import { FADES_OVER, REACHES_ON, ROUNDS, WORLD_TILES } from './level-slope.constants';
import type { WorldLevels } from './level-slope.type';
import { worldLevels } from './world-levels';

const known = new Map<number, Float32Array>();

const solve = ({ levels, toRight: right, toBelow: below }: WorldLevels): Float32Array => {
  const lifts = new Float32Array(levels.length), share = 1 / (4 + 1 / FADES_OVER ** 2);
  for (let round = 0; round < ROUNDS; round += 1) {
    for (let at = 0; at < lifts.length; at += 1) {
      if (levels[at] !== levels[at]) continue;
      const own = lifts[at] ?? 0, east = right[at] ?? NaN, west = right[at - 1] ?? NaN, south = below[at] ?? NaN, north = below[at - WORLD_TILES] ?? NaN;
      const beside = (east === east ? (lifts[at + 1] ?? 0) + east : own) + (west === west ? (lifts[at - 1] ?? 0) - west : own) + (south === south ? (lifts[at + WORLD_TILES] ?? 0) + south : own) + (north === north ? (lifts[at - WORLD_TILES] ?? 0) - north : own);
      lifts[at] = own + (beside * share - own) * REACHES_ON;
    }
  }
  return lifts;
};

const worldSlope = (first: number): Float32Array => {
  const found = known.get(first);
  if (found) return found;
  const lifts = solve(worldLevels(first));
  known.set(first, lifts);
  return lifts;
};

export { worldSlope };
