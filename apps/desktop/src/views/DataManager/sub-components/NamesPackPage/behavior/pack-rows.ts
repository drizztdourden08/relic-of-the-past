/* @layer renderer-components @kind logic */
import { MENU_FORM, nameCatalog } from '@rotp/languages';
import type { NameDeclaration, NamePack } from '@rotp/languages';
import type { PackRow } from '../NamesPackPage.type';
import { isBlankText } from './is-blank-text';

const shownText = (text = ''): string => (isBlankText(text) ? '' : text);

const packRows = ({ languages, declares, values }: NamePack): PackRow[] => {
  const rowOf = ({ key, label, category, menuSlots }: NameDeclaration, custom: boolean): PackRow => {
    const texts: Record<string, string> = {};
    const menus: Record<string, string> = {};
    for (const language of languages) {
      const value = values[language.key]?.[key];
      texts[language.key] = shownText(value?.base);
      menus[language.key] = shownText(value?.forms?.[MENU_FORM]);
    }
    return { key, label, category, custom, values: texts, menus: !custom && menuSlots.length > 0 ? menus : null };
  };
  const own = declares.filter(({ key }) => !nameCatalog.find(key));
  return [...own.map((one) => rowOf(one, true)), ...nameCatalog.all().map((one) => rowOf(one, false))];
};

export { packRows };
