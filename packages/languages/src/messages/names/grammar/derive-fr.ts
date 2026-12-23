/* @layer shared-game @kind logic */
import type { FormId, NameGrammar, NameValue } from '../../variables/types';
import { ARTICLES, PLURAL_END } from './articles-fr.constants';
import { BASE_FORM, MENU_FORM, PLURAL_FORM } from './grammar.constants';
import type { ArticleKey } from './rules-fr.type';

const genderKey = (grammar: NameGrammar): ArticleKey | null => (
  grammar.gender === 'm' || grammar.gender === 'f' ? grammar.gender : null
);

const articleKey = (grammar: NameGrammar, form: FormId): ArticleKey | null => {
  if (grammar.number === 'pl') return 'pl';
  if (grammar.elides && form !== 'indef') return 'el';
  return genderKey(grammar);
};

const withArticle = (value: NameValue, form: FormId): string | null => {
  const key = articleKey(value.grammar ?? {}, form);
  const article = key === null ? undefined : ARTICLES[form]?.[key];
  return article === undefined ? null : `${article}${value.base}`;
};

const pluralOf = (value: NameValue): string => (
  value.grammar?.number === 'pl' || PLURAL_END.test(value.base) ? value.base : `${value.base}s`
);

const deriveFr = (value: NameValue, form: FormId): string | null => {
  if (form === BASE_FORM) return value.base;
  if (form === PLURAL_FORM) return pluralOf(value);
  if (form === MENU_FORM) return value.base.toUpperCase();
  return form in ARTICLES ? withArticle(value, form) : null;
};

export { deriveFr };
