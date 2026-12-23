/* @layer shared-game @kind logic */
import { nameCatalog } from '../names/catalog/name-catalog';
import { rulesFor } from '../names/grammar/rules-for';
import { layerNames } from '../names/resolve/layer-names';
import type { PackNames } from '../names/resolve/name-layers.type';
import type { LanguageSet } from '../types';
import type { NameBake } from './compile.type';

const nameBakeOf = (set: LanguageSet, namePacks: PackNames[] = []): NameBake | null => {
  if ((set.nameVariables?.length ?? 0) === 0 && namePacks.length === 0) return null;
  return {
    index: layerNames({ catalog: nameCatalog.all(), set, packs: namePacks }),
    rules: rulesFor(set.base),
  };
};

export { nameBakeOf };
