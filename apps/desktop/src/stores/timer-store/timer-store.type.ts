/* @layer renderer-stores @kind types */
interface TimerRun {
  accumulatedMs: number;
  startedAt: number | null;
}

interface TimerStore extends TimerRun {
  start: () => void;
  stop: () => void;
  reset: () => void;
}

export type { TimerRun, TimerStore };
