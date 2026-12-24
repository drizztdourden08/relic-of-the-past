/* @layer renderer-components @kind logic */
import { packFromSet, packWithSetValues, slugPackId } from '@rotp/languages';
import type { LanguageSet, NamePack } from '@rotp/languages';
import { PACK_VERSION } from '../PackageNamesDialog.constants';
import type { PackDraft } from '../PackageNamesDialog.type';

const withoutOwnNames = (pack: NamePack): NamePack => {
  const own = new Set(pack.declares.map((one) => one.key));
  const values = Object.fromEntries(Object.entries(pack.values).map(([language, names]) => (
    [language, Object.fromEntries(Object.entries(names).filter(([key]) => !own.has(key)))]
  )));
  return { ...pack, declares: [], values };
};

const buildPack = (set: LanguageSet, { title, scope, includeOwn, extraSets }: PackDraft): NamePack => {
  const meta = { id: slugPackId(title), title: title.trim(), author: set.author ?? '', version: PACK_VERSION, description: '' };
  const pack = extraSets.reduce((sum, other) => packWithSetValues(sum, other, scope), packFromSet(set, meta, scope));
  return includeOwn ? pack : withoutOwnNames(pack);
};

export { buildPack };
