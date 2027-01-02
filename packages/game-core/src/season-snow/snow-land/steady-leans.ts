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
  const across = leans.across.slice(), near: number[] = [];
  for (const [cell, sort] of sorts.entries()) {
    const x = cell % width;
    if (sort !== SORT.raised || x < STEADY.reach || x >= width - STEADY.reach) continue;
    for (let at = 0; at <= STEADY.reach * 2; at += 1) near[at] = valueAt(across, cell + at - STEADY.reach);
    leans.across[cell] = middleOf(near);
  }
  return leans;
};

export { steadyLeans };
