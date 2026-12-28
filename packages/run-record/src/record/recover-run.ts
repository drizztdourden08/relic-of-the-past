/* @layer shared-run @kind logic */
import type { RunRecord } from './run-record.type';
import { isLocked } from '../clock/is-locked';
import { sittingsMs } from '../clock/sittings-ms';
import { appendLog } from './append-log';
import { closeOpenSitting } from './close-open-sitting';

const recoverRun = (run: RunRecord): RunRecord => {
  const open = run.sittings.find(({ to }) => to === null);
  if (isLocked(run) || open === undefined) return run;
  const at = open.from + Math.max(0, run.realMs - sittingsMs(run, open.from));
  const closed: RunRecord = { ...run, status: 'break', sittings: closeOpenSitting(run.sittings, at) };
  if (run.marks.includes('crash')) return closed;
  return appendLog({ ...closed, marks: [...run.marks, 'crash'] }, { kind: 'mark', detail: 'crash' }, at);
};

export { recoverRun };
