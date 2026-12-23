/* @layer shared-game @kind logic */
import { isSearchablePhrase } from '../../variables/is-searchable-phrase';
import type { FormId, NameValue } from '../../variables/types';
import { BASE_FORM, MENU_FORM } from '../grammar/grammar.constants';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameEntry, NameIndex } from '../resolve/name-index.type';
import { EVERYDAY_WORD_KEYS } from './convert.constants';
import type { SearchPhrase } from './convert.type';

const formIdsOf = (value: NameValue, rules: GrammarRules): Set<FormId> => {
  const formIds = new Set([BASE_FORM, ...rules.forms.map((form) => form.id), ...Object.keys(value.forms ?? {})]);
  formIds.delete(MENU_FORM);
  return formIds;
};

const formText = (value: NameValue, form: FormId, rules: GrammarRules): string | null => (
  form === BASE_FORM ? value.base : (value.forms?.[form] ?? rules.derive(value, form))
);

const phrasesOf = (entry: NameEntry, rules: GrammarRules): SearchPhrase[] => {
  const value = entry.baseline ?? entry.layers[0]?.value;
  if (!value) return [];
  const { key } = entry.declaration;

  const seen = new Set<string>();
  const phrases: SearchPhrase[] = [];
  for (const form of formIdsOf(value, rules)) {
    const text = formText(value, form, rules);
    if (text === null || seen.has(text) || !isSearchablePhrase(text)) continue;
    seen.add(text);
    phrases.push({ key, form, text, everydayWord: EVERYDAY_WORD_KEYS.has(key) });
  }
  return phrases;
};

const searchPhrases = (index: NameIndex, rules: GrammarRules): SearchPhrase[] => (
  [...index.values()]
    .flatMap((entry) => phrasesOf(entry, rules))
    .sort((a, b) => b.text.length - a.text.length)
);

export { searchPhrases };
