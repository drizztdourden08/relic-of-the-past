/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { CountedEvent } from './run-event.type';
import { COUNT_OF_EVENT } from './run-event.constants';

const addCount = (run: RunRecord, event: { kind: CountedEvent }): RunRecord => {
  const key = COUNT_OF_EVENT[event.kind];
  return { ...run, counts: { ...run.counts, [key]: run.counts[key] + 1 } };
};

export { addCount };
