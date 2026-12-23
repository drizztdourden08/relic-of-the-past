/* @layer shared-game @kind constants */
import type { GrammarRules, LanguageFamily } from './grammar.type';
import { RULES_DE } from './rules-de.constants';
import { RULES_EN } from './rules-en.constants';
import { RULES_FR } from './rules-fr.constants';
import { RULES_JA } from './rules-ja.constants';

const RULES: Record<LanguageFamily, GrammarRules> = {
  en: RULES_EN,
  de: RULES_DE,
  fr: RULES_FR,
  ja: RULES_JA,
};

export { RULES };
