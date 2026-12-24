/* @layer shared-game @kind constants */
import { deriveJa } from './derive-ja';
import { BASE_FORM, MENU_FORM } from './grammar.constants';
import type { GrammarRules } from './grammar.type';

const RULES_JA: GrammarRules = {
  language: 'ja',
  forms: [
    { id: BASE_FORM, label: 'Name', derived: true },
    { id: MENU_FORM, label: 'Menu', derived: true },
  ],
  facts: [],
  derive: deriveJa,
};

export { RULES_JA };
