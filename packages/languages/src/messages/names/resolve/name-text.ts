/* @layer shared-game @kind logic */
import type { GrammarRules } from '../grammar/grammar.type';
import type { RefToken } from '../../tokens/parse-ref';
import type { NameIndex } from './name-index.type';
import { valueText } from './value-text';

const nameText = (index: NameIndex, token: RefToken, rules: GrammarRules): string | null => {
  const value = index.get(token.key)?.layers[0]?.value;
  return value ? valueText(value, token, rules) : null;
};

const baselineText = (index: NameIndex, token: RefToken, rules: GrammarRules): string | null => {
  const value = index.get(token.key)?.baseline;
  return value ? valueText(value, token, rules) : null;
};

export { baselineText, nameText };
