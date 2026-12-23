/* @layer shared-storage @kind logic */
import { languageFamily } from '../messages/names';
import { declarationOf } from '../messages/names/resolve/declaration-of';
import type { LanguageSet, NameValue } from '../messages';
import { NAMES_PACK_FORMAT } from './names-pack.constants';
import type { NamePack, NamePackMeta, PackScope } from './names-pack.type';

const sameValue = (a: NameValue, b: NameValue | undefined): boolean => JSON.stringify(a) === JSON.stringify(b);

const packFromSet = (set: LanguageSet, meta: NamePackMeta, scope: PackScope = 'changed'): NamePack => {
  const family = languageFamily(set.base);
  if (family === null) throw new Error(`A names pack cannot be made from a set based on "${set.base}".`);

  const rows = (set.nameVariables ?? []).filter((row) => (
    scope === 'all' || row.origin === 'user' || !sameValue(row.value, row.authored)
  ));
  const names: Record<string, NameValue> = {};
  for (const row of rows) names[row.key] = row.value;

  return {
    ...meta,
    format: NAMES_PACK_FORMAT,
    declares: rows.filter((row) => row.origin === 'user').map(declarationOf),
    values: { [family]: names },
  };
};

export { packFromSet };
