/* @layer renderer-stores @kind logic */
import type { TimerRun } from './timer-store.type';

const elapsedMs = ({ accumulatedMs, startedAt }: TimerRun, now: number): number =>
  startedAt === null ? accumulatedMs : accumulatedMs + now - startedAt;

export { elapsedMs };
