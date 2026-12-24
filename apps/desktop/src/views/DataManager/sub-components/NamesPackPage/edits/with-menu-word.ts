/* @layer renderer-components @kind logic */
import { MENU_FORM, isMenuOnly, menuOnlyValue } from '@rotp/languages';
import type { FamilyNames, NamePack, PackNameValue } from '@rotp/languages';
import { withForm } from '@app/language-editor/behavior/names';

const valueWith = (value: PackNameValue | undefined, menu: string): PackNameValue | null => {
  if (value !== undefined && !isMenuOnly(value)) return withForm(value, MENU_FORM, menu);
  return menu === '' ? null : menuOnlyValue(menu);
};

const withMenuWord = (pack: NamePack, language: string, key: string, menu: string): NamePack => {
  const { [key]: value, ...others } = pack.values[language] ?? {};
  const next = valueWith(value, menu);
  const names: FamilyNames = next === null ? others : { ...pack.values[language], [key]: next };
  return { ...pack, values: { ...pack.values, [language]: names } };
};

export { withMenuWord };
