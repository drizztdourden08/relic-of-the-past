/* @layer shared-game @kind types */
import type { LanguageSet } from '../../types';
import type { NameDeclaration, NameValue } from '../../variables/types';
import type { LanguageFamily } from '../grammar/grammar.type';

type PackNames = {
  id: string;
  declares: NameDeclaration[];
  values: Partial<Record<LanguageFamily, Record<string, NameValue>>>;
};

type NameLayers = {
  catalog: NameDeclaration[];
  set: Pick<LanguageSet, 'base' | 'nameVariables'>;
  packs: PackNames[];
};

export type { NameLayers, PackNames };
