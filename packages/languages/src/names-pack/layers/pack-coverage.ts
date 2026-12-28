/* @layer shared-storage @kind logic */
import { nameCatalog, packKeyFor } from '../../messages/names';
import type { LayerSet, PackNames } from '../../messages/names';
import { filledNames } from '../../messages/names/resolve/filled-names';
import type { PackCoverage } from './layers.type';

const packCoverage = (set: LayerSet, pack: PackNames): PackCoverage => {
  const language = packKeyFor(pack.values, set);
  const keys = language === null ? [] : Object.keys(filledNames(pack.values[language] ?? {}));
  const rows = new Set((set.nameVariables ?? []).map((row) => row.key));
  const isShown = (key: string): boolean => rows.has(key) || (nameCatalog.find(key)?.menuSlots.length ?? 0) > 0;
  return { language, count: keys.length, found: keys.filter(isShown).length };
};

export { packCoverage };
