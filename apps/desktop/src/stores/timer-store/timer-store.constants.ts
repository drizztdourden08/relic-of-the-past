/* @layer renderer-stores @kind constants */
import type { TimerRun } from './timer-store.type';

const TIMER_AT_ZERO: TimerRun = { accumulatedMs: 0, startedAt: null };

export { TIMER_AT_ZERO };
