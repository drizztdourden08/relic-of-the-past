/* @layer shared-game @kind logic */
import { isSearchablePhrase } from '../../variables/is-searchable-phrase';
import type { FormId, NameValue } from '../../variables/types';
import { BASE_FORM, MENU_FORM } from '../grammar/grammar.constants';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameEntry, NameIndex } from '../resolve/name-index.type';
import { isTextSpelling } from '../resolve/text-spelling';
import { EVERYDAY_WORD_KEYS, PROPER_NAME_CATEGORIES, WORD_GAP } from './convert.constants';
import type { SearchPhrase } from './convert.type';

const formIdsOf = (value: NameValue, rules: GrammarRules): FormId[] => {
  const ids = new Set([BASE_FORM, ...rules.forms.map((form) => form.id), ...Object.keys(value.forms ?? {})]);
  return [...ids].filter((form) => form !== MENU_FORM && !isTextSpelling(form));
};

const formText = (value: NameValue, form: FormId, rules: GrammarRules): string | null => (
  form === BASE_FORM ? value.base : (value.forms?.[form] ?? rules.derive(value, form))
);

const textsOf = (value: NameValue, rules: GrammarRules): Map<string, FormId> => {
  const texts = new Map<string, FormId>();
  for (const form of formIdsOf(value, rules)) {
    const text = formText(value, form, rules);
    if (text !== null && !texts.has(text) && isSearchablePhrase(text)) texts.set(text, form);
  }
  return texts;
};

const phrasesOf = (entry: NameEntry, rules: GrammarRules): SearchPhrase[] => {
  const value = entry.baseline ?? entry.layers[0]?.value;
  if (!value) return [];
  const { key, category } = entry.declaration;
  const texts = textsOf(value, rules);
  const shared = {
    key,
    spellings: new Set(texts.keys()),
    severalWords: WORD_GAP.test(value.base),
    everydayWord: EVERYDAY_WORD_KEYS.has(key),
    properName: PROPER_NAME_CATEGORIES.has(category),
  };
  const base = value.base.toLowerCase();
  return [...texts].map(([text, form]) => ({
    ...shared, form, text, nameAt: Math.max(0, text.toLowerCase().indexOf(base)),
  }));
};

const searchPhrases = (index: NameIndex, rules: GrammarRules): SearchPhrase[] => (
  [...index.values()]
    .flatMap((entry) => phrasesOf(entry, rules))
    .sort((a, b) => b.text.length - a.text.length)
);

export { searchPhrases };
