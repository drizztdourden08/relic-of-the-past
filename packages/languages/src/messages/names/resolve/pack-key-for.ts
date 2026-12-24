/* @layer shared-game @kind logic */
import { languageFamily } from '../grammar/language-family';
import type { LayerSet, PackValues } from './name-layers.type';

const packKeyFor = (values: PackValues, set: LayerSet): string | null => {
  const holds = (key: string): boolean => Object.hasOwn(values, key) && Object.keys(values[key] ?? {}).length > 0;
  if (set.id !== undefined && holds(set.id)) return set.id;
  if (holds(set.base)) return set.base;
  const family = languageFamily(set.base);
  if (family === null) return null;
  if (holds(family)) return family;
  return Object.keys(values).find((key) => languageFamily(key) === family && holds(key)) ?? null;
};

export { packKeyFor };
