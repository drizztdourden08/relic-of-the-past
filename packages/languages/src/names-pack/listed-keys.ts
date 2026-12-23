/* @layer shared-storage @kind logic */
import { isRecord } from './is-record';

const listedKeys = (list: unknown): Set<string> => {
  const keys = new Set<string>();
  if (!Array.isArray(list)) return keys;
  for (const item of list) {
    if (isRecord(item) && typeof item.key === 'string') keys.add(item.key);
  }
  return keys;
};

export { listedKeys };
