/* @layer renderer-components @kind logic */
import { nameCatalog } from '@rotp/languages';
import type { NameDeclaration, NamePack } from '@rotp/languages';
import type { PackRow } from '../NamesPackPage.type';

const packRows = ({ languages, declares, values }: NamePack): PackRow[] => {
  const rowOf = ({ key, label, category }: NameDeclaration, custom: boolean): PackRow => {
    const texts: Record<string, string> = {};
    for (const language of languages) texts[language.key] = values[language.key]?.[key]?.base ?? '';
    return { key, label, category, custom, values: texts };
  };
  const own = declares.filter(({ key }) => !nameCatalog.find(key));
  return [...own.map((one) => rowOf(one, true)), ...nameCatalog.all().map((one) => rowOf(one, false))];
};

export { packRows };
