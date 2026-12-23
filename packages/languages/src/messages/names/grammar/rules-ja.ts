/* @layer shared-game @kind logic */
import type { FormId, NameValue } from '../../variables/types';
import { BASE_FORM, MENU_FORM } from './grammar.constants';
import type { GrammarRules } from './grammar.type';

const derive = (value: NameValue, form: FormId): string | null => (
  form === BASE_FORM || form === MENU_FORM ? value.base : null
);

const RULES_JA: GrammarRules = {
  language: 'ja',
  forms: [
    { id: BASE_FORM, label: 'Name', derived: true },
    { id: MENU_FORM, label: 'Menu', derived: true },
  ],
  facts: [],
  derive,
};

export { RULES_JA };
