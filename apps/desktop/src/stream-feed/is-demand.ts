/* @layer renderer-lib @kind logic */
import type { Demand } from '@rotp/stream-views';

const isDemand = (data: unknown): data is Demand => {
  if (typeof data !== 'object' || data === null) return false;
  const { kinds, frames, sound } = data as Partial<Demand>;
  return Array.isArray(kinds) && typeof frames === 'boolean' && typeof sound === 'boolean';
};

export { isDemand };
