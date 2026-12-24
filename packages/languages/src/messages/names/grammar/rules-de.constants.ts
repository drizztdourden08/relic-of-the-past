/* @layer shared-game @kind constants */
import { deriveDe } from './derive-de';
import { BASE_FORM, MENU_FORM, PLURAL_FORM } from './grammar.constants';
import type { GrammarRules } from './grammar.type';

const RULES_DE: GrammarRules = {
  language: 'de',
  forms: [
    { id: BASE_FORM, label: 'Name', derived: true },
    { id: PLURAL_FORM, label: 'Plural', derived: false },
    { id: 'nom', label: 'Nominativ', derived: true },
    { id: 'akk', label: 'Akkusativ', derived: true },
    { id: 'dat', label: 'Dativ', derived: true },
    { id: 'gen', label: 'Genitiv', derived: true },
    { id: MENU_FORM, label: 'Menü', derived: true },
  ],
  facts: ['gender', 'number'],
  derive: deriveDe,
};

export { RULES_DE };
