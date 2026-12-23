/* @layer shared-game @kind logic */
import type { NameIndex } from './name-index.type';

const lowerNames = (index: NameIndex, keys: readonly string[]): NameIndex => {
  const lowered: NameIndex = new Map(index);
  for (const key of keys) {
    const entry = lowered.get(key);
    if (entry && entry.layers.length > 1) lowered.set(key, { ...entry, layers: entry.layers.slice(1) });
  }
  return lowered;
};

const canLower = (index: NameIndex, keys: readonly string[]): boolean =>
  keys.some((key) => (index.get(key)?.layers.length ?? 0) > 1);

export { canLower, lowerNames };
