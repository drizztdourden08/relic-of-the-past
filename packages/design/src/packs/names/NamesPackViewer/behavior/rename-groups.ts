/* @layer renderer-components @kind logic */
import { isMenuOnly, languageFamily, nameCatalog, originalValue } from '@rotp/languages';
import type { NamePack, PackLanguage } from '@rotp/languages';
import type { RenameGroup } from '../NamesPackViewer.type';

const familyOf = ({ key, family }: PackLanguage) => languageFamily(key) ?? family ?? null;

const renameGroups = (pack: NamePack): RenameGroup[] => {
  const declared = new Map(pack.declares.map((one) => [one.key, one.label]));

  return pack.languages
    .map((language) => ({
      language,
      rows: Object.entries(pack.values[language.key] ?? {}).map(([key, value]) => ({
        key,
        label: declared.get(key) ?? nameCatalog.find(key)?.label ?? key,
        value: isMenuOnly(value) ? value.forms.menu : value.base,
        menuOnly: isMenuOnly(value),
        original: originalValue(key, familyOf(language))?.base ?? null,
        isNew: declared.has(key) && !nameCatalog.find(key),
      })),
    }))
    .filter(({ rows }) => rows.length > 0);
};

export { renameGroups };
