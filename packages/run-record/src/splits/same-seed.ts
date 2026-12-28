/* @layer shared-run @kind logic */
import type { RunSeed } from '../record/run-record.type';

const sameSeed = (a: RunSeed | null, b: RunSeed | null): boolean => {
  if (a === null || b === null) return a === b;
  return a.name === b.name && a.options === b.options && a.placement === b.placement;
};

export { sameSeed };
