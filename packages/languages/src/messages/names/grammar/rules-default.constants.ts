/* @layer shared-game @kind constants */
import { deriveDefault } from './derive-default';
import { BASE_FORM, MENU_FORM } from './grammar.constants';
import type { GrammarRules } from './grammar.type';

const RULES_DEFAULT: GrammarRules = {
  language: 'default',
  forms: [
    { id: BASE_FORM, label: 'Name', derived: true },
    { id: MENU_FORM, label: 'Menu', derived: true },
  ],
  facts: [],
  derive: deriveDefault,
};

export { RULES_DEFAULT };
