/* @layer renderer-components @kind logic */
import type { FamilyNames, NamePack } from '@rotp/languages';

const withoutName = (names: FamilyNames, key: string): FamilyNames => (
  Object.fromEntries(Object.entries(names).filter(([name]) => name !== key))
);

const withoutVariable = (pack: NamePack, key: string): NamePack => ({
  ...pack,
  declares: pack.declares.filter((one) => one.key !== key),
  values: Object.fromEntries(Object.entries(pack.values).map(([language, names]) => [language, withoutName(names, key)])),
});

export { withoutVariable };
