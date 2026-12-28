/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';

const sittingsMs = (run: RunRecord, now: number): number =>
  run.sittings.reduce((total, { from, to }) => total + Math.max(0, (to ?? now) - from), 0);

export { sittingsMs };
