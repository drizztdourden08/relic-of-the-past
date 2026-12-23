/* @layer shared-game @kind constants */
import { deriveEn } from './derive-en';
import { BASE_FORM, MENU_FORM, PLURAL_FORM } from './grammar.constants';
import type { GrammarRules } from './grammar.type';

const RULES_EN: GrammarRules = {
  language: 'en',
  forms: [
    { id: BASE_FORM, label: 'Name', derived: true },
    { id: PLURAL_FORM, label: 'Plural', derived: true },
    { id: 'def', label: 'With "the"', derived: true },
    { id: 'indef', label: 'With "a" or "an"', derived: true },
    { id: MENU_FORM, label: 'Menu', derived: true },
  ],
  facts: ['number', 'elides'],
  derive: deriveEn,
};

export { RULES_EN };
