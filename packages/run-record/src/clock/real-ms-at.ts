/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import { elapsedMs } from './elapsed-ms';
import { isLocked } from './is-locked';

const realMsAt = (run: RunRecord, now: number): number =>
  isLocked(run) ? run.realMs : Math.max(run.realMs, elapsedMs(run, now));

export { realMsAt };
