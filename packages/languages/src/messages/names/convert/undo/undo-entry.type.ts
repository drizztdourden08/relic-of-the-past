/* @layer shared-game @kind types */
import type { SetNameVariable } from '../../../variables/types';
import type { GrammarRules } from '../../grammar/grammar.type';

type UndoContext = {
  rows: Map<string, SetNameVariable>;
  rules: GrammarRules;
  keep: ReadonlySet<string>;
};

export type { UndoContext };
