/* @layer shared-storage @kind logic */
import { declarationOf } from '../messages/names/resolve/declaration-of';
import type { LanguageSet, NameValue, PackNameValue, SetNameVariable } from '../messages';
import { withoutTextSpellings } from '../messages/names';
import { NAMES_PACK_FORMAT } from './names-pack.constants';
import type { NamePack, NamePackMeta, PackLanguage, PackScope } from './names-pack.type';
import { languageOfCode, packLanguageOf } from './pack-languages';
import { packValueOfRow } from './pack-value-of-row';

const sameValue = (a: NameValue, b: NameValue | undefined): boolean => JSON.stringify(a) === JSON.stringify(b);

const packFromSet = (set: LanguageSet, meta: NamePackMeta, scope: PackScope = 'changed', language?: PackLanguage): NamePack => {
  const target = language ?? packLanguageOf(set) ?? languageOfCode(set.base);
  const rows = (set.nameVariables ?? []).filter((row) => (
    scope === 'all' || row.origin === 'user' || !sameValue(row.value, row.authored)
  ));
  const valueOf = (row: SetNameVariable): PackNameValue => (
    scope === 'all' ? withoutTextSpellings(row.value) : packValueOfRow(row)
  );

  return {
    ...meta,
    format: NAMES_PACK_FORMAT,
    languages: [target],
    declares: rows.filter((row) => row.origin === 'user').map((row) => declarationOf(row)),
    values: { [target.key]: Object.fromEntries(rows.map((row) => [row.key, valueOf(row)])) },
  };
};

export { packFromSet };
