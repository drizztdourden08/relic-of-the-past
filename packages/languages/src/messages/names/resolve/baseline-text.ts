/* @layer shared-game @kind logic */
import type { GrammarRules } from '../grammar/grammar.type';
import type { RefToken } from '../../tokens/parse-ref.type';
import type { NameIndex } from './name-index.type';
import { valueText } from './value-text';

const baselineText = (index: NameIndex, token: RefToken, rules: GrammarRules): string | null => {
  const value = index.get(token.key)?.baseline;
  return value ? valueText(value, token, rules) : null;
};

export { baselineText };
