/* @layer renderer-stores @kind logic */
import type { TimerRun } from './timer-store.type';

const startedRun = (run: TimerRun, now: number): TimerRun =>
  run.startedAt === null ? { accumulatedMs: run.accumulatedMs, startedAt: now } : run;

export { startedRun };
