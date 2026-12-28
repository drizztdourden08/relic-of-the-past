/* @layer shared-game @kind types */
import type { GrammarRules } from '../names/grammar/grammar.type';

type MenuLines = {
  lines: readonly string[];
  marks: ReadonlyMap<number, string>;
  language: GrammarRules['language'];
};

export type { MenuLines };
