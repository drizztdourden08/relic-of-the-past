/* @layer renderer-components @kind logic */
import { languageFamily, packFromSet, packWithSetValues, slugPackId } from '@rotp/languages';
import type { LanguageSet, NamePack, PackScope } from '@rotp/languages';

type PackDraft = { title: string; scope: PackScope; includeOwn: boolean; extraSets: readonly LanguageSet[] };

const PACK_VERSION = '1.0.0';

const withoutOwnNames = (pack: NamePack): NamePack => {
  const own = new Set(pack.declares.map((one) => one.key));
  const values: NamePack['values'] = {};
  for (const [family, names] of Object.entries(pack.values)) {
    values[family as keyof NamePack['values']] = Object.fromEntries(Object.entries(names ?? {}).filter(([key]) => !own.has(key)));
  }
  return { ...pack, declares: [], values };
};

const canPackage = (set: Pick<LanguageSet, 'base'>): boolean => languageFamily(set.base) !== null;

const countNames = (set: LanguageSet, scope: PackScope): number => {
  if (!canPackage(set)) return 0;
  const pack = packFromSet(set, { id: 'count', title: 'count', author: '', version: PACK_VERSION, description: '' }, scope);
  return Object.values(pack.values).reduce((sum, names) => sum + Object.keys(names ?? {}).length, 0);
};

const countOwnNames = (set: LanguageSet): number => (set.nameVariables ?? []).filter((row) => row.origin === 'user').length;

const buildPack = (set: LanguageSet, { title, scope, includeOwn, extraSets }: PackDraft): NamePack => {
  const meta = { id: slugPackId(title), title: title.trim(), author: set.author ?? '', version: PACK_VERSION, description: '' };
  const pack = extraSets.filter(canPackage).reduce((sum, other) => packWithSetValues(sum, other, scope), packFromSet(set, meta, scope));
  return includeOwn ? pack : withoutOwnNames(pack);
};

export { buildPack, canPackage, countNames, countOwnNames };
export type { PackDraft };
