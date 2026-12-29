/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import { sittingsMs } from './sittings-ms';

const elapsedMs = (run: RunRecord, now: number): number => {
  const { race } = run.setup;
  if (race === undefined || race.pauseStops) return sittingsMs(run, now);
  return Math.max(0, now - (run.sittings[0]?.from ?? now));
};

export { elapsedMs };
