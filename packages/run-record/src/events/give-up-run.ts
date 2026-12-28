/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { realMsAt } from '../clock/real-ms-at';
import { closeOpenSitting } from '../record/close-open-sitting';

const giveUpRun = (run: RunRecord, event: RunEventOf<'given-up'>): RunRecord => ({
  ...run,
  status: 'given-up',
  realMs: realMsAt(run, event.at),
  sittings: closeOpenSitting(run.sittings, event.at),
});

export { giveUpRun };
