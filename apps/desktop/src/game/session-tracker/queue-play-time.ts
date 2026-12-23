/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { playClockState } from './play-clock-state';

const queuePlayTime = (job: () => Promise<void>): Promise<void> => {
  playClockState.queue = playClockState.queue.then(job).catch(() => {
    log.error('[Session] Play time was not read or saved');
  });
  return playClockState.queue;
};

export { queuePlayTime };
