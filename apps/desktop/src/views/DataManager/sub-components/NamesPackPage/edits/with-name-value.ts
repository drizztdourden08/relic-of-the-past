/* @layer renderer-components @kind logic */
import { MENU_FORM, isMenuOnly, menuOnlyValue, originalValue } from '@rotp/languages';
import type { FamilyNames, NamePack, NameValue, PackLanguage, PackNameValue } from '@rotp/languages';
import { withBase } from '@app/language-editor/behavior/names';

const freshValue = (base: string, original: NameValue | null): NameValue => (
  original?.grammar ? { base, grammar: original.grammar } : { base }
);

const withoutBase = (value: PackNameValue | undefined, original: NameValue | null): PackNameValue | null => {
  const menu = value?.forms?.[MENU_FORM];
  return menu === undefined || menu === original?.forms?.[MENU_FORM] ? null : menuOnlyValue(menu);
};

const fullValue = (value: PackNameValue | undefined, base: string, original: NameValue | null): NameValue => {
  if (value === undefined) return freshValue(base, original);
  return isMenuOnly(value) ? { ...freshValue(base, original), forms: { ...value.forms } } : value;
};

const withNameValue = (pack: NamePack, language: PackLanguage, key: string, base: string): NamePack => {
  const { [key]: value, ...others } = pack.values[language.key] ?? {};
  const original = originalValue(key, language.family ?? null);
  const next = base === '' ? withoutBase(value, original) : withBase(fullValue(value, base, original), base, original);
  const names: FamilyNames = next === null ? others : { ...pack.values[language.key], [key]: next };
  return { ...pack, values: { ...pack.values, [language.key]: names } };
};

export { withNameValue };
