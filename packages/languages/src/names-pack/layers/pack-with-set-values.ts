/* @layer shared-storage @kind logic */
import type { LanguageSet } from '../../messages';
import type { NamePack, PackScope } from '../names-pack.type';
import { packFromSet } from '../pack-from-set';

const packWithSetValues = (pack: NamePack, other: LanguageSet, scope: PackScope): NamePack => {
  const { id, title, author, version, description } = pack;
  const added = packFromSet(other, { id, title, author, version, description }, scope);
  const declared = new Set(pack.declares.map((one) => one.key));
  return {
    ...pack,
    declares: [...pack.declares, ...added.declares.filter((one) => !declared.has(one.key))],
    values: { ...added.values, ...pack.values },
  };
};

export { packWithSetValues };
