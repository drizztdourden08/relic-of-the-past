/* @layer bridge-wasm @kind logic */
import { LONGEST_COVER_MS } from './live-scene.constants';
import type { Arrival } from './live-scene.type';

const createArrival = (): Arrival => {
  const now: { isComing: boolean; since: number | null } = { isComing: true, since: null };

  const start = (): void => {
    now.isComing = true;
    now.since = null;
  };

  return {
    start,
    isComing: () => now.isComing,
    step: ({ isBlack, isFresh }, isReady, time) => {
      if (isBlack || !isFresh) {
        start();
        return 'passes';
      }
      if (!now.isComing) return 'passes';
      now.since ??= time;
      if (!isReady && time - now.since <= LONGEST_COVER_MS) return 'covers';
      now.isComing = false;
      return isReady ? 'opens' : 'passes';
    },
  };
};

export { createArrival };
