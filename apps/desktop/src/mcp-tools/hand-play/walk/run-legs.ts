/* @layer renderer-app @kind logic */
import { crossOne } from './cross-one';
import { walkOne } from './walk-one';
import type { LegEnd, WalkLeg, WalkRun } from './walk.type';

const runLegs = async (run: WalkRun, legs: readonly WalkLeg[]): Promise<LegEnd> => {
  for (const leg of legs) {
    const stop = leg.kind === 'walk' ? await walkOne(run, leg.to) : await crossOne(run, leg);
    if (stop) return { stop, leg };
  }
  return { stop: null, leg: null };
};

export { runLegs };
