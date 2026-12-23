/* @layer shared-storage @kind logic */
import type { LanguageSet } from '../../messages';
import { languageFamily } from '../../messages/names';
import type { PackNames } from '../../messages/names';
import type { PackCoverage } from './layers.type';

const packCoverage = (set: Pick<LanguageSet, 'base' | 'nameVariables'>, pack: PackNames): PackCoverage => {
  const family = languageFamily(set.base);
  const keys = family === null ? [] : Object.keys(pack.values[family] ?? {});
  const rows = new Set((set.nameVariables ?? []).map((row) => row.key));
  return { count: keys.length, found: keys.filter((key) => rows.has(key)).length };
};

export { packCoverage };
