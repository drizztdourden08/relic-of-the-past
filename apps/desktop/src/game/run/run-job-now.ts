/* @layer bridge-wasm @kind logic */
import { wasmGetRunFrames } from '@rotp/game-core';
import { enqueueRunJob } from './enqueue-run-job';
import { runSession } from './run-session';

const runJobNow = (job: (at: number) => void | Promise<void>): void => {
  enqueueRunJob(runSession.on ? wasmGetRunFrames() : runSession.lastFrames, job);
};

export { runJobNow };
