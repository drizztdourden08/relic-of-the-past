/* @layer shared-game @kind types */
import type { LanguageSet } from '../../types';
import type { NameDeclaration, PackNameValue } from '../../variables/types';

type PackValues = Record<string, Record<string, PackNameValue>>;

type PackNames = {
  id: string;
  declares: NameDeclaration[];
  values: PackValues;
};

type LayerSet = Pick<LanguageSet, 'base' | 'nameVariables'> & { id?: string };

type NameLayers = {
  catalog: NameDeclaration[];
  set: LayerSet;
  packs: PackNames[];
};

export type { LayerSet, NameLayers, PackNames, PackValues };
