/* @layer renderer-components @kind types */
import type { GrammarRules, NameIndex } from '@rotp/languages';

type NameRowsParams = {
  index: NameIndex;
  rules: GrammarRules;
  used: Record<string, number>;
  problems: ReadonlySet<string>;
  found: ReadonlySet<string> | null;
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

type NameRowFacts = { problem: boolean; absent: boolean; changed: boolean; uses: number };

export type { NameRowFacts, NameRowFilter, NameRowsParams, NameTexts };
