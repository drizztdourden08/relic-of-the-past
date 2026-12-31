/* @layer bridge-wasm @kind logic */
import { BAND_ROWS, BANDS_PER_PICTURE } from './ground-bake.constants';
import type { BakeRule, BakeWork } from './ground-bake.type';
import { rulesFor } from './rules-for';
import { runRule } from './run-rule';

const bakeInSteps = (work: BakeWork): (() => boolean) => {
  const { width, height, parts } = work.bake;
  const jobs = rulesFor(parts).flatMap((rule) => Array.from({ length: Math.ceil(height / BAND_ROWS) }, (_, band): [BakeRule, number] => [rule, band * BAND_ROWS]));
  let done = 0;
  return () => {
    for (const [rule, top] of jobs.slice(done, done + BANDS_PER_PICTURE)) runRule(work, rule, [0, top, width, BAND_ROWS]);
    done += BANDS_PER_PICTURE;
    return done >= jobs.length;
  };
};

export { bakeInSteps };
