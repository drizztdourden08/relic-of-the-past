/* @layer shared-game @kind logic */
import type { GrammarRules } from './grammar.type';
import { languageFamily } from './language-family';
import { RULES_DEFAULT } from './rules-default.constants';
import { RULES } from './rules-for.constants';

const rulesFor = (base: string): GrammarRules => {
  const family = languageFamily(base);
  return family === null ? RULES_DEFAULT : RULES[family];
};

export { rulesFor };
