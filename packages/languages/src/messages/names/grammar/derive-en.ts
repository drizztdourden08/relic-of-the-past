/* @layer shared-game @kind logic */
import type { FormId, NameValue } from '../../variables/types';
import { CONSONANT_Y_END, SIBILANT_END } from './endings-en.constants';
import { BASE_FORM, MENU_FORM, PLURAL_FORM } from './grammar.constants';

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

const possessiveOf = (value: NameValue): string => (
  isPlural(value) && value.base.endsWith('s') ? `${value.base}'` : `${value.base}'s`
);

const deriveEn = (value: NameValue, form: FormId): string | null => {
  if (form === BASE_FORM) return value.base;
  if (form === PLURAL_FORM) return pluralOf(value);
  if (form === 'def') return `the ${value.base}`;
  if (form === 'indef') return indefiniteOf(value);
  if (form === 'possessive') return possessiveOf(value);
  if (form === MENU_FORM) return value.base.toUpperCase();
  return null;
};

export { deriveEn };
