/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { realMsAt } from '../clock/real-ms-at';
import { closeOpenSitting } from '../record/close-open-sitting';

const closeRun = (run: RunRecord, event: RunEventOf<'closed'>): RunRecord => ({
  ...run,
  status: 'break',
  realMs: realMsAt(run, event.at),
  sittings: closeOpenSitting(run.sittings, event.at),
});

export { closeRun };
