/* @layer shared-together @kind logic */
import { OFFSET_DRIFT } from './motion.constants';

/**
 * The sender's clock seen from here. The quickest message so far tells the way's own delay; later ones only
 * waited longer. The estimate gives way slowly, so a way that has become slower is noticed too.
 */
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
