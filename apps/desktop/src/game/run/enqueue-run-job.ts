/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { runSession } from './run-session';
import { syncRunFrames } from './sync-run-frames';

const enqueueRunJob = (frames: number, job: (at: number) => void | Promise<void>): void => {
  const at = Date.now();
  runSession.queue = runSession.queue
    .then(() => {
      syncRunFrames(frames);
      return job(at);
    })
    .catch((error: unknown) => {
      log.error(`[Run] ${error instanceof Error ? error.message : String(error)}`);
    });
};

export { enqueueRunJob };
