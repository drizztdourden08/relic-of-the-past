/* @layer shared-run @kind logic */
import type { RunEventId } from '../record/run-record.type';

const freshSplitId = (taken: readonly string[], event: RunEventId): string => {
  const base = event.replace(':', '-');
  if (!taken.includes(base)) return base;
  let n = 2;
  while (taken.includes(`${base}-${n}`)) n += 1;
  return `${base}-${n}`;
};

export { freshSplitId };
