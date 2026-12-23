/* @layer shared-game @kind logic */
import type { FormId, NameGrammar, NameValue } from '../../variables/types';
import { ARTICLES } from './articles-de.constants';
import { BASE_FORM, MENU_FORM, PLURAL_FORM } from './grammar.constants';
import type { ArticleKey } from './rules-de.type';

const articleKey = (grammar: NameGrammar): ArticleKey | null => {
  if (grammar.number === 'pl') return 'pl';
  return grammar.gender ?? null;
};

const withArticle = (value: NameValue, form: FormId): string | null => {
  const key = articleKey(value.grammar ?? {});
  const article = key === null ? undefined : ARTICLES[form]?.[key];
  return article === undefined ? null : `${article} ${value.base}`;
};

const deriveDe = (value: NameValue, form: FormId): string | null => {
  if (form === BASE_FORM) return value.base;
  if (form === PLURAL_FORM) return value.grammar?.number === 'pl' ? value.base : null;
  if (form === MENU_FORM) return value.base.toUpperCase();
  return form in ARTICLES ? withArticle(value, form) : null;
};

export { deriveDe };
