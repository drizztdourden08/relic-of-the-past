/* @layer shared-game @kind logic */
import type { LanguageSet, Token } from '../../types';
import { rulesFor } from '../grammar/rules-for';
import { refTokens } from '../resolve/ref-tokens';
import { valueText } from '../resolve/value-text';
import { mergeText } from './merge-text';

const inlineName = (set: LanguageSet, key: string): LanguageSet => {
  const row = set.nameVariables?.find((candidate) => candidate.key === key);
  if (!row) return set;
  const rules = rulesFor(set.base);

  const dialogue = set.dialogue.map((entry) => {
    if (!entry.tokens.some((token) => token.t === 'ref' && token.key === key)) return entry;
    const tokens = entry.tokens.flatMap((token): Token[] => (
      token.t === 'ref' && token.key === key ? refTokens(token, valueText(row.value, token, rules)) : [token]
    ));
    return { ...entry, tokens: mergeText(tokens) };
  });

  return { ...set, dialogue, nameVariables: (set.nameVariables ?? []).filter((candidate) => candidate.key !== key) };
};

export { inlineName };
