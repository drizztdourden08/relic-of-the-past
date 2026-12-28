/* @layer renderer-stores @kind logic */
import { elapsedMs } from './elapsed-ms';
import type { TimerRun } from './timer-store.type';

const stoppedRun = (run: TimerRun, now: number): TimerRun => ({ accumulatedMs: elapsedMs(run, now), startedAt: null });

export { stoppedRun };
