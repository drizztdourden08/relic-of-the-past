/* @layer shared-game @kind logic */
import type { FormId, NameValue } from '../../variables/types';
import { BASE_FORM, MENU_FORM, PLURAL_FORM } from './grammar.constants';
import type { GrammarRules } from './grammar.type';

const SIBILANT_END = /(s|x|z|ch|sh)$/i;
const CONSONANT_Y_END = /[^aeiou]y$/i;

const isPlural = (value: NameValue): boolean => value.grammar?.number === 'pl';

const pluralOf = (value: NameValue): string => {
  const { base } = value;
  if (isPlural(value)) return base;
  if (CONSONANT_Y_END.test(base)) return `${base.slice(0, -1)}ies`;
  return SIBILANT_END.test(base) ? `${base}es` : `${base}s`;
};

const indefiniteOf = (value: NameValue): string | null => {
  if (isPlural(value)) return null;
  return `${value.grammar?.elides ? 'an' : 'a'} ${value.base}`;
};

const derive = (value: NameValue, form: FormId): string | null => {
  if (form === BASE_FORM) return value.base;
  if (form === PLURAL_FORM) return pluralOf(value);
  if (form === 'def') return `the ${value.base}`;
  if (form === 'indef') return indefiniteOf(value);
  if (form === MENU_FORM) return value.base.toUpperCase();
  return null;
};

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
  derive,
};

export { RULES_EN };
