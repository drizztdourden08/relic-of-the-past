/* @layer shared-run @kind logic */
import type { RunRecord, RunSitting } from './run-record.type';
import { elapsedMs } from '../clock/elapsed-ms';
import { isLocked } from '../clock/is-locked';
import { appendLog } from './append-log';
import { closeOpenSitting } from './close-open-sitting';

const lastSeenAt = (run: RunRecord, open: RunSitting): number =>
  open.from + Math.max(0, run.realMs - elapsedMs(run, open.from));

const recoverRun = (run: RunRecord): RunRecord => {
  const open = run.sittings.find(({ to }) => to === null);
  if (isLocked(run) || open === undefined) return run;
  const at = lastSeenAt(run, open);
  const closed: RunRecord = { ...run, status: 'break', sittings: closeOpenSitting(run.sittings, at) };
  if (run.marks.includes('crash')) return closed;
  return appendLog({ ...closed, marks: [...run.marks, 'crash'] }, { kind: 'mark', detail: 'crash' }, at);
};

export { recoverRun };
