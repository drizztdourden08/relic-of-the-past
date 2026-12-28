/* @layer shared-run @kind logic */
import type { RunRecord, SplitTime } from '../record/run-record.type';
import type { RunEventOf } from './run-event.type';
import { realMsAt } from '../clock/real-ms-at';
import { appendLog } from '../record/append-log';

const takeSplit = (run: RunRecord, event: RunEventOf<'split'>): RunRecord => {
  const { id, at, held } = event;
  const known = run.setup.splits.some((split) => split.id === id);
  if (!known || run.taken.some((split) => split.id === id)) return run;
  const before = held === true && run.marks.includes('started-late');
  const time: SplitTime = before
    ? { id, realMs: 0, frames: 0, penaltyMs: 0 }
    : { id, realMs: realMsAt(run, at), frames: run.frames, penaltyMs: run.penaltyMs };
  return appendLog({ ...run, taken: [...run.taken, time] }, { kind: 'split', detail: id }, at);
};

export { takeSplit };
