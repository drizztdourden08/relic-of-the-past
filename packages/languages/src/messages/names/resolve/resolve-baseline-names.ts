/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import type { GrammarRules } from '../grammar/grammar.type';
import { baselineText } from './baseline-text';
import type { NameIndex } from './name-index.type';
import { resolveWith } from './resolve-with';

const resolveBaselineNames = (tokens: Token[], index: NameIndex, rules: GrammarRules): Token[] =>
  resolveWith(tokens, index, rules, baselineText);

export { resolveBaselineNames };
