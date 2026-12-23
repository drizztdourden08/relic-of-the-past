/* @layer renderer-components @kind types */
import type { GrammarRules, NameIndex } from '@rotp/languages';

type SetNames = {
  index: NameIndex;
  rules: GrammarRules;
  formIds: ReadonlySet<string>;
};

export type { SetNames };
