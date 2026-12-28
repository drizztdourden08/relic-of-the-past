/* @layer bridge-wasm @kind logic */
import type { RunClockEvent } from '@rotp/game-core';
import { enqueueRunJob } from './enqueue-run-job';
import { runClockJob } from './run-clock-job';

const handleClockEvent = (event: RunClockEvent): void => {
  enqueueRunJob(event.frames, (at) => runClockJob(event, at));
};

export { handleClockEvent };
