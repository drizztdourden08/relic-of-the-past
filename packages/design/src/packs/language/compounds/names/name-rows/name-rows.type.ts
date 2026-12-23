/* @layer renderer-components @kind types */
import type { GrammarRules, NameIndex } from '@rotp/languages';

type NameRowsParams = {
  index: NameIndex;
  rules: GrammarRules;
  used: Record<string, number>;
  problems: ReadonlySet<string>;
};

type NameRowFilter = {
  query: string;
  category: string;
  changed: boolean;
  problem: boolean;
  unused: boolean;
};

export type { NameRowFilter, NameRowsParams };
