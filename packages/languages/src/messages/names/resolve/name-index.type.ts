/* @layer shared-game @kind types */
import type { NameDeclaration, NameValue } from '../../variables/types';

type NameSource =
  | { from: 'pack'; packId: string }
  | { from: 'set' }
  | { from: 'authored' }
  | { from: 'original' };

type NameLayer = { value: NameValue; source: NameSource };

type NameEntry = {
  declaration: NameDeclaration;
  layers: NameLayer[];
  baseline: NameValue | null;
};

type NameIndex = Map<string, NameEntry>;

export type { NameEntry, NameIndex, NameLayer, NameSource };
