/* @layer bridge-wasm @kind state */
import { ARRIVAL_MS } from './ground-renderer.constants';
import type { Arrival, Arrivals } from './ground-renderer.type';

const createArrivals = (): Arrivals => {
  const known = new Map<number, Arrival>();
  return {
    share: (key, { isReady, isSeen, time }) => {
      const now = known.get(key) ?? { isLate: false, since: null };
      known.set(key, now);
      if (!isReady) {
        now.isLate ||= isSeen;
        return 0;
      }
      now.since ??= time;
      return now.isLate ? Math.min(1, (time - now.since) / ARRIVAL_MS) : 1;
    },
    keep: (keys) => { for (const key of [...known.keys()]) if (!keys.includes(key)) known.delete(key); },
  };
};

export { createArrivals };
