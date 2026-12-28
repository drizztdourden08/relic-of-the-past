/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import { isLocked } from './is-locked';
import { sittingsMs } from './sittings-ms';

const realMsAt = (run: RunRecord, now: number): number =>
  isLocked(run) ? run.realMs : Math.max(run.realMs, sittingsMs(run, now));

export { realMsAt };
