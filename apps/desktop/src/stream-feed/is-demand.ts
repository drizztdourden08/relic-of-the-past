/* @layer renderer-lib @kind logic */
import type { Demand } from '@rotp/stream-views';

const isDemand = (data: unknown): data is Demand => {
  if (typeof data !== 'object' || data === null) return false;
  const { kinds, frames, bare, sound } = data as Partial<Demand>;
  return Array.isArray(kinds) && [frames, bare, sound].every((wish) => typeof wish === 'boolean');
};

export { isDemand };
