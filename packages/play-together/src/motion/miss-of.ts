/* @layer shared-together @kind logic */
import { NO_MISS, SNAP_PX } from './motion.constants';
import type { Miss, Spot } from './motion.type';

const missOf = (before: { x: number; y: number } | null, after: Spot | null, now: number): Miss => {
  if (before === null || after === null) return NO_MISS;
  const miss = { x: before.x - after.x, y: before.y - after.y, since: now };
  return Math.hypot(miss.x, miss.y) > SNAP_PX ? NO_MISS : miss;
};

export { missOf };
