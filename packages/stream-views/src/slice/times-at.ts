/* @layer shared-config @kind logic */
import type { TimerSlice } from './run-slice.type';

const timesAt = ({ realMs, gameMs, realRuns, gameRuns, readAt }: TimerSlice, now: number): { realMs: number; gameMs: number } => {
  const passed = Math.max(0, now - readAt);
  return { realMs: realMs + (realRuns ? passed : 0), gameMs: gameMs + (gameRuns ? passed : 0) };
};

export { timesAt };
