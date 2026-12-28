/* @layer shared-run @kind logic */
import type { RunEventId, RunRecord } from '../record/run-record.type';

const splitsForEvent = (run: RunRecord, event: RunEventId): string[] => {
  const taken = new Set(run.taken.map(({ id }) => id));
  return run.setup.splits.filter((split) => split.event === event && !taken.has(split.id)).map(({ id }) => id);
};

export { splitsForEvent };
