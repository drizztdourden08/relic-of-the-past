/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameIndex } from './name-index.type';
import { baselineText, nameText } from './name-text';

type NameTextOf = typeof nameText;

const resolveWith = (tokens: Token[], index: NameIndex, rules: GrammarRules, textOf: NameTextOf): Token[] => (
  tokens.map((token): Token => {
    if (token.t !== 'ref') return token;
    const text = textOf(index, token, rules);
    return text === null ? token : { t: 'text', v: text };
  })
);

const resolveNames = (tokens: Token[], index: NameIndex, rules: GrammarRules): Token[] =>
  resolveWith(tokens, index, rules, nameText);

const resolveBaselineNames = (tokens: Token[], index: NameIndex, rules: GrammarRules): Token[] =>
  resolveWith(tokens, index, rules, baselineText);

export { resolveBaselineNames, resolveNames };
