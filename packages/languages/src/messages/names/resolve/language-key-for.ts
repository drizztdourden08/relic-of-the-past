/* @layer shared-game @kind logic */
import { languageFamily } from '../grammar/language-family';
import type { LayerSet } from './name-layers.type';

const languageKeyFor = (keys: readonly string[], set: LayerSet): string | null => {
  if (set.id !== undefined && keys.includes(set.id)) return set.id;
  if (keys.includes(set.base)) return set.base;
  const family = languageFamily(set.base);
  if (family === null) return null;
  return keys.includes(family) ? family : keys.find((key) => languageFamily(key) === family) ?? null;
};

export { languageKeyFor };
