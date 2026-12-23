/* @layer shared-game @kind logic */
import type { GrammarRules, LanguageFamily } from './grammar.type';
import { languageFamily } from './language-family';
import { RULES_DE } from './rules-de';
import { RULES_DEFAULT } from './rules-default';
import { RULES_EN } from './rules-en';
import { RULES_FR } from './rules-fr';
import { RULES_JA } from './rules-ja';

const RULES: Record<LanguageFamily, GrammarRules> = {
  en: RULES_EN,
  de: RULES_DE,
  fr: RULES_FR,
  ja: RULES_JA,
};

const rulesFor = (base: string): GrammarRules => {
  const family = languageFamily(base);
  return family === null ? RULES_DEFAULT : RULES[family];
};

export { rulesFor };
