/* @layer shared-storage @kind logic */
import type { LanguageSet, SetNameVariable } from '../../messages';
import { layerNames, nameCatalog } from '../../messages/names';
import type { PackNames } from '../../messages/names';

const setWithPackNames = (set: LanguageSet, packs: PackNames[]): LanguageSet => {
  const index = layerNames({ catalog: nameCatalog.all(), set, packs });
  const rows = new Map((set.nameVariables ?? []).map((row) => [row.key, row]));

  for (const [key, entry] of index) {
    const top = entry.layers[0];
    if (!top || top.source.from !== 'pack') continue;
    const row = rows.get(key);
    const next: SetNameVariable = row
      ? { ...row, value: top.value }
      : { ...entry.declaration, kind: 'name', value: top.value, ...(entry.baseline ? { authored: entry.baseline } : {}) };
    rows.set(key, next);
  }

  return { ...set, nameVariables: [...rows.values()] };
};

export { setWithPackNames };
