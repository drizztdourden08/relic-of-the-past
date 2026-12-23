/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameIndex } from './name-index.type';
import { nameText } from './name-text';
import { resolveWith } from './resolve-with';

const resolveNames = (tokens: Token[], index: NameIndex, rules: GrammarRules): Token[] =>
  resolveWith(tokens, index, rules, nameText);

export { resolveNames };
