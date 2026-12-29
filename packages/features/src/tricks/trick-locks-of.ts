/* @layer shared @kind logic */
import { TRICKS } from './tricks.constants';
import type { TrickLocks } from './trick-locks.type';

const trickLocksOf = (ids: readonly string[]): TrickLocks => {
  const chosen = TRICKS.filter(({ id }) => ids.includes(id));
  return {
    off: [...new Set(chosen.flatMap(({ removedBy }) => removedBy))],
    on: [...new Set(chosen.flatMap(({ requires }) => (requires === null ? [] : [requires])))],
  };
};

export { trickLocksOf };
