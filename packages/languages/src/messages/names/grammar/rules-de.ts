/* @layer shared-game @kind logic */
import type { FormId, NameGrammar, NameValue } from '../../variables/types';
import { BASE_FORM, MENU_FORM, PLURAL_FORM } from './grammar.constants';
import type { GrammarRules } from './grammar.type';

type ArticleKey = 'm' | 'f' | 'n' | 'pl';

const ARTICLES: Record<string, Partial<Record<ArticleKey, string>>> = {
  nom: { m: 'der', f: 'die', n: 'das', pl: 'die' },
  akk: { m: 'den', f: 'die', n: 'das', pl: 'die' },
  dat: { m: 'dem', f: 'der', n: 'dem' },
  gen: { f: 'der', pl: 'der' },
};

const articleKey = (grammar: NameGrammar): ArticleKey | null => {
  if (grammar.number === 'pl') return 'pl';
  return grammar.gender ?? null;
};

const withArticle = (value: NameValue, form: FormId): string | null => {
  const key = articleKey(value.grammar ?? {});
  const article = key === null ? undefined : ARTICLES[form]?.[key];
  return article === undefined ? null : `${article} ${value.base}`;
};

const derive = (value: NameValue, form: FormId): string | null => {
  if (form === BASE_FORM) return value.base;
  if (form === PLURAL_FORM) return value.grammar?.number === 'pl' ? value.base : null;
  if (form === MENU_FORM) return value.base.toUpperCase();
  return form in ARTICLES ? withArticle(value, form) : null;
};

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
  derive,
};

export { RULES_DE };
