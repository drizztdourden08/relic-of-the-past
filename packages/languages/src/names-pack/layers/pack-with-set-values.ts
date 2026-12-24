/* @layer shared-storage @kind logic */
import type { LanguageSet } from '../../messages';
import type { NamePack, PackScope } from '../names-pack.type';
import { packFromSet } from '../pack-from-set';
import { packLanguageOf } from '../pack-languages';

const packWithSetValues = (pack: NamePack, other: LanguageSet, scope: PackScope): NamePack => {
  const language = packLanguageOf(other, new Set(pack.languages.map(({ key }) => key)));
  if (language === null) return pack;
  const { id, title, author, version, description } = pack;
  const added = packFromSet(other, { id, title, author, version, description }, scope, language);
  const declared = new Set(pack.declares.map((one) => one.key));
  return {
    ...pack,
    languages: [...pack.languages, language],
    declares: [...pack.declares, ...added.declares.filter((one) => !declared.has(one.key))],
    values: { ...pack.values, ...added.values },
  };
};

export { packWithSetValues };
