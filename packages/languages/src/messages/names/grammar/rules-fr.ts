/* @layer shared-game @kind logic */
import type { FormId, NameGrammar, NameValue } from '../../variables/types';
import { BASE_FORM, MENU_FORM, PLURAL_FORM } from './grammar.constants';
import type { GrammarRules } from './grammar.type';

type ArticleKey = 'm' | 'f' | 'el' | 'pl';

const ARTICLES: Record<string, Record<ArticleKey, string>> = {
  def: { m: 'le ', f: 'la ', el: "l'", pl: 'les ' },
  indef: { m: 'un ', f: 'une ', el: '', pl: 'des ' },
  de: { m: 'du ', f: 'de la ', el: "de l'", pl: 'des ' },
  a: { m: 'au ', f: 'à la ', el: "à l'", pl: 'aux ' },
};

const PLURAL_END = /[sxz]$/i;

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

const derive = (value: NameValue, form: FormId): string | null => {
  if (form === BASE_FORM) return value.base;
  if (form === PLURAL_FORM) return pluralOf(value);
  if (form === MENU_FORM) return value.base.toUpperCase();
  return form in ARTICLES ? withArticle(value, form) : null;
};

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
  derive,
};

export { RULES_FR };
