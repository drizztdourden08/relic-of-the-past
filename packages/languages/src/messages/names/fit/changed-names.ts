/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import type { RefToken } from '../../tokens/parse-ref';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameIndex } from '../resolve/name-index.type';
import { baselineText, nameText } from '../resolve/name-text';

type ChangedName = { key: string; text: string };

const changedOf = (token: RefToken, index: NameIndex, rules: GrammarRules): ChangedName | null => {
  const text = nameText(index, token, rules);
  if (text === null || text === baselineText(index, token, rules)) return null;
  return { key: token.key, text };
};

const changedNames = (tokens: Token[], index: NameIndex, rules: GrammarRules): ChangedName[] => {
  const changed: ChangedName[] = [];
  for (const token of tokens) {
    const found = token.t === 'ref' ? changedOf(token, index, rules) : null;
    if (found) changed.push(found);
  }
  return changed;
};

export { changedNames };
export type { ChangedName };
