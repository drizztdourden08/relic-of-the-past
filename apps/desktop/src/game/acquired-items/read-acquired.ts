/* @layer bridge-wasm @kind logic */
import type { AcquiredRecord } from './acquired-items.type';

const readAcquired = (saved: unknown): AcquiredRecord => {
  if (typeof saved !== 'object' || saved === null || Array.isArray(saved)) return {};
  return Object.fromEntries(Object.entries(saved).map(([file, ids]: [string, unknown]) => [
    file, Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : [],
  ]));
};

export { readAcquired };
