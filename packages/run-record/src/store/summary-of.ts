/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunSummary } from './run-index.type';
import { shownTimes } from '../clock/shown-times';

const summaryOf = (run: RunRecord, now: number): RunSummary => {
  const { id, slot, status, marks, code, setup, sittings } = run;
  return {
    id,
    slot,
    status,
    startedAt: sittings[0]?.from ?? now,
    ...shownTimes(run, now),
    seedName: setup.seed?.name ?? null,
    marks,
    code,
    ...(setup.race === undefined ? {} : { race: setup.race.code }),
  };
};

export { summaryOf };
