/* @layer bridge-wasm @kind logic */
import { leanAt } from './lean-at';
import { STEADY } from './snow-depth.constants';
import { SORT } from './snow-land.constants';
import type { SnowDraft, SteadyLeans } from './snow-land.type';
import { valueAt } from './value-at';

const middleOf = (values: number[]): number => values.sort((first, second) => first - second)[Math.floor(values.length / 2)] ?? 0;

const steadyLeans = ({ scene, sorts, width }: SnowDraft): SteadyLeans => {
  const leans: SteadyLeans = { across: new Float32Array(sorts.length), down: new Float32Array(sorts.length) };
  for (const [cell, sort] of sorts.entries()) if (sort === SORT.raised) [leans.across[cell], leans.down[cell]] = leanAt(scene, cell);
  const across = leans.across.slice();
  for (const [cell, sort] of sorts.entries()) {
    const x = cell % width;
    if (sort !== SORT.raised || x < STEADY.reach || x >= width - STEADY.reach) continue;
    leans.across[cell] = middleOf(Array.from({ length: STEADY.reach * 2 + 1 }, (_, at) => valueAt(across, cell + at - STEADY.reach)));
  }
  return leans;
};

export { steadyLeans };
