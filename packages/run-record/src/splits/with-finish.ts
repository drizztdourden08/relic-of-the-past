/* @layer shared-run @kind logic */
import { FINISH_EVENT } from './split.constants';
import type { ListedSplit } from './split.type';

const withFinish = (splits: readonly ListedSplit[]): ListedSplit[] => {
  const seen = new Set<string>();
  const kept = splits.filter((split) => {
    if (split.event === FINISH_EVENT || seen.has(split.id)) return false;
    seen.add(split.id);
    return true;
  });
  return [...kept, { id: FINISH_EVENT, name: null, event: FINISH_EVENT }];
};

export { withFinish };
