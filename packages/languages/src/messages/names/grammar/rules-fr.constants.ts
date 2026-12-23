/* @layer shared-game @kind constants */
import { deriveFr } from './derive-fr';
import { BASE_FORM, MENU_FORM, PLURAL_FORM } from './grammar.constants';
import type { GrammarRules } from './grammar.type';

const RULES_FR: GrammarRules = {
  language: 'fr',
  forms: [
    { id: BASE_FORM, label: 'Nom', derived: true },
    { id: PLURAL_FORM, label: 'Pluriel', derived: true },
    { id: 'def', label: 'le, la, les', derived: true },
    { id: 'indef', label: 'un, une, des', derived: true },
    { id: 'de', label: 'du, de la, des', derived: true },
    { id: 'a', label: 'au, à la, aux', derived: true },
    { id: MENU_FORM, label: 'Menu', derived: true },
  ],
  facts: ['gender', 'number', 'elides'],
  derive: deriveFr,
};

export { RULES_FR };
