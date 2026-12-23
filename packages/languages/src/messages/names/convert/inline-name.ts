/* @layer shared-game @kind logic */
import type { LanguageSet, Token } from '../../types';
import { rulesFor } from '../grammar/rules-for';
import { valueText } from '../resolve/value-text';

const mergeText = (tokens: Token[]): Token[] => {
  const merged: Token[] = [];
  for (const token of tokens) {
    const last = merged.at(-1);
    if (token.t === 'text' && last?.t === 'text') merged[merged.length - 1] = { t: 'text', v: last.v + token.v };
    else merged.push(token);
  }
  return merged;
};

const inlineName = (set: LanguageSet, key: string): LanguageSet => {
  const row = set.nameVariables?.find((candidate) => candidate.key === key);
  if (!row) return set;
  const rules = rulesFor(set.base);

  const dialogue = set.dialogue.map((entry) => {
    if (!entry.tokens.some((token) => token.t === 'ref' && token.key === key)) return entry;
    const tokens = entry.tokens.map((token): Token => (
      token.t === 'ref' && token.key === key ? { t: 'text', v: valueText(row.value, token, rules) } : token
    ));
    return { ...entry, tokens: mergeText(tokens) };
  });

  return { ...set, dialogue, nameVariables: (set.nameVariables ?? []).filter((candidate) => candidate.key !== key) };
};

export { inlineName };
