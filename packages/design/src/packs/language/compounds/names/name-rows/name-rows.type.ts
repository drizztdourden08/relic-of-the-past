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

type NameTexts = {
  value: string;
  before: string | null;
  menu: string | null;
  menuBefore: string | null;
};

export type { NameRowFilter, NameRowsParams, NameTexts };
