/* @layer shared-game @kind logic */
import { parseTokens } from '../../tokens/parse-tokens';
import type { RefToken } from '../../tokens/parse-ref.type';
import type { Token } from '../../types';
import { BASE_FORM } from '../grammar/grammar.constants';
import { isTextSpelling } from './text-spelling';

const refTokens = (token: RefToken, text: string): Token[] => (
  isTextSpelling(token.form ?? BASE_FORM) ? parseTokens(text) : [{ t: 'text', v: text }]
);

export { refTokens };
