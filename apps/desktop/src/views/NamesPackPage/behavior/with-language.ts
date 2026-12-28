/* @layer renderer-components @kind logic */
import type { FamilyNames, NamePack, PackLanguage } from '@rotp/languages';

const startNames = ({ languages, declares, values }: NamePack): FamilyNames => {
  const names: FamilyNames = {};
  for (const { key } of declares) {
    const from = languages.find((one) => values[one.key]?.[key] !== undefined);
    const base = from ? values[from.key]?.[key]?.base : undefined;
    if (base !== undefined) names[key] = { base };
  }
  return names;
};

const withLanguage = (pack: NamePack, language: PackLanguage): NamePack => {
  if (pack.languages.some(({ key }) => key === language.key)) return pack;
  return {
    ...pack,
    languages: [...pack.languages, language],
    values: { ...pack.values, [language.key]: startNames(pack) },
  };
};

export { withLanguage };
