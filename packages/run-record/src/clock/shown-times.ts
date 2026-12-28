/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';
import type { ShownTimes } from './clock.type';
import { gameMsOf } from './game-ms-of';
import { realMsAt } from './real-ms-at';

const shownTimes = (run: RunRecord, now: number): ShownTimes => ({
  realMs: realMsAt(run, now) + run.penaltyMs,
  gameMs: gameMsOf(run.frames) + run.penaltyMs,
});

export { shownTimes };
