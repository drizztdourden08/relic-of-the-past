/* @layer shared-together @kind logic */
import type { ProgressRecord, ProgressStep, ProgressTally, SharedPlace } from './progress.type';

const settle = (steps: readonly ProgressStep[], record: ProgressRecord, tally: ProgressTally, places: readonly SharedPlace[]): void => {
  const taken = new Set(steps.map(({ at }) => at));
  for (const { at, merge } of places) {
    if (!taken.has(at)) continue;
    if (merge === 'highest') tally.reach(at, record.merged(at));
    if (merge === 'steps') tally.reach(at, record.total(at));
  }
};

export { settle };
