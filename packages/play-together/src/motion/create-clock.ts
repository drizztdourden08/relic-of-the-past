/* @layer shared-together @kind logic */
import { OFFSET_DRIFT } from './motion.constants';

const createClock = (): { hear: (at: number, now: number) => void; read: (now: number) => number } => {
  let offset: number | null = null;
  return {
    hear: (at, now) => {
      const seen = now - at;
      offset = offset === null || seen < offset ? seen : offset + (seen - offset) * OFFSET_DRIFT;
    },
    read: (now) => now - (offset ?? 0),
  };
};

export { createClock };
