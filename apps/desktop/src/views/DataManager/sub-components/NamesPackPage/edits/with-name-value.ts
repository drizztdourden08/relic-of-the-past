/* @layer renderer-components @kind logic */
import { originalValue } from '@rotp/languages';
import type { FamilyNames, NamePack, NameValue, PackLanguage } from '@rotp/languages';
import { withBase } from '@app/language-editor/behavior/names';

const freshValue = (base: string, original: NameValue | null): NameValue => (
  original?.grammar ? { base, grammar: original.grammar } : { base }
);

const withNameValue = (pack: NamePack, language: PackLanguage, key: string, base: string): NamePack => {
  const names: FamilyNames = { ...pack.values[language.key] };
  const original = originalValue(key, language.family ?? null);
  if (base === '') delete names[key];
  else names[key] = withBase(names[key] ?? freshValue(base, original), base, original);
  return { ...pack, values: { ...pack.values, [language.key]: names } };
};

export { withNameValue };
