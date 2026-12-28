/* @layer shared-game @kind logic */
import { closestLetters } from '../fit/closest-letters';
import { menuReader } from '../fit/menu-reader';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameEntry } from '../resolve/name-index.type';
import { fullMenuText } from './full-menu-text';

const changedMenuText = (entry: NameEntry, rules: GrammarRules): string | null => {
  const text = fullMenuText(entry, rules);
  return text === null ? null : closestLetters(text, menuReader);
};

export { changedMenuText };
