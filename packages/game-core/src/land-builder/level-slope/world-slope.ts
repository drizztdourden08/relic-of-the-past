/* @layer bridge-wasm @kind logic */
import { FADES_OVER, REACHES_ON, ROUNDS, WORLD_TILES } from './level-slope.constants';
import type { WorldLevels } from './level-slope.type';
import { worldLevels } from './world-levels';

const known = new Map<number, Float32Array>();

const over = (own: number, rise = NaN, lift = 0): number => (Number.isNaN(rise) ? own : lift + rise);

const solve = ({ levels, toRight: right, toBelow: below }: WorldLevels): Float32Array => {
  const lifts = new Float32Array(levels.length), share = 1 / (4 + 1 / FADES_OVER ** 2);
  for (let round = 0; round < ROUNDS; round += 1) {
    for (let at = 0; at < lifts.length; at += 1) {
      if (Number.isNaN(levels[at])) continue;
      const own = lifts[at] ?? 0, beside = over(own, right[at], lifts[at + 1]) + over(own, -(right[at - 1] ?? NaN), lifts[at - 1]) + over(own, below[at], lifts[at + WORLD_TILES]) + over(own, -(below[at - WORLD_TILES] ?? NaN), lifts[at - WORLD_TILES]);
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
