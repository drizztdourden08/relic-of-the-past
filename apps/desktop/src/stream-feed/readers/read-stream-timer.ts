/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { elapsedMs, useTimerStore } from '@app/stores/timer-store';

const readStreamTimer = (): StreamSlices['timer'] => {
  const run = useTimerStore.getState();
  return {
    elapsedMs: Math.round(elapsedMs(run, performance.now())),
    running: run.startedAt !== null,
    readAt: Date.now(),
    splits: [],
  };
};

export { readStreamTimer };
