/* @layer shared-storage @kind logic */
import { packKeyFor } from '../../messages/names';
import type { LayerSet, PackNames } from '../../messages/names';
import type { PackCoverage } from './layers.type';

const packCoverage = (set: LayerSet, pack: PackNames): PackCoverage => {
  const language = packKeyFor(pack.values, set);
  const keys = language === null ? [] : Object.keys(pack.values[language] ?? {});
  const rows = new Set((set.nameVariables ?? []).map((row) => row.key));
  return { language, count: keys.length, found: keys.filter((key) => rows.has(key)).length };
};

export { packCoverage };
