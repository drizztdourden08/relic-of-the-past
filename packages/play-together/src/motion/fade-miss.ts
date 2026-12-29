/* @layer shared-together @kind logic */
import { EASE_MS, SNAP_PX } from './motion.constants';
import type { Miss, Spot } from './motion.type';

const NO_MISS: Miss = { x: 0, y: 0, since: 0 };

const missAt = ({ x, y, since }: Miss, now: number): { x: number; y: number } => {
  const share = Math.max(0, 1 - (now - since) / EASE_MS);
  return { x: x * share, y: y * share };
};

const missOf = (before: { x: number; y: number } | null, after: Spot | null, now: number): Miss => {
  if (before === null || after === null) return NO_MISS;
  const miss = { x: before.x - after.x, y: before.y - after.y, since: now };
  return Math.hypot(miss.x, miss.y) > SNAP_PX ? NO_MISS : miss;
};

export { missAt, missOf, NO_MISS };
