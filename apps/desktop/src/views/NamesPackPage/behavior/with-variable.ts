/* @layer renderer-components @kind logic */
import type { FamilyNames, NameDeclaration, NamePack } from '@rotp/languages';

const withVariable = (pack: NamePack, key: string, label: string): NamePack => {
  const declaration: NameDeclaration = { key, category: 'custom', label, origin: 'user', menuSlots: [], records: [] };
  const values: Record<string, FamilyNames> = { ...pack.values };
  for (const language of pack.languages) values[language.key] = { ...values[language.key], [key]: { base: label } };
  return { ...pack, declares: [...pack.declares, declaration], values };
};

export { withVariable };
