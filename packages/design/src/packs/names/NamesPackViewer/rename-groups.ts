/* @layer renderer-components @kind logic */
import { nameCatalog, originalValue } from '@rotp/languages';
import type { LanguageFamily, NamePack } from '@rotp/languages';
import type { RenameGroup } from './NamesPackViewer.type';

const renameGroups = (pack: NamePack): RenameGroup[] => {
  const declared = new Map(pack.declares.map((one) => [one.key, one.label]));
  const families = Object.keys(pack.values) as LanguageFamily[];

  return families
    .map((family) => ({
      family,
      rows: Object.entries(pack.values[family] ?? {}).map(([key, value]) => ({
        key,
        label: declared.get(key) ?? nameCatalog.find(key)?.label ?? key,
        value: value.base,
        original: originalValue(key, family)?.base ?? null,
      })),
    }))
    .filter(({ rows }) => rows.length > 0);
};

export { renameGroups };
