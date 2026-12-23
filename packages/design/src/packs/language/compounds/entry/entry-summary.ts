/* @layer renderer-components @kind logic */
import type { Token } from '@rotp/languages';
import type { FactWords } from './entry-words.type';
import { tallyTokens } from './tally-tokens';

const summarizeEntry = (tokens: Token[], words: FactWords): string[] => {
  const { insertsName, digits, terms, waits, pauses } = tallyTokens(tokens);
  const phrases: string[] = [];

  if (insertsName) phrases.push(words.playerName);
  if (digits > 0) phrases.push(words.digits(digits));
  if (terms.length > 0) phrases.push(words.names(terms));
  if (waits > 0) phrases.push(words.waits(waits));
  if (pauses > 0) phrases.push(words.pauses(pauses));

  return phrases;
};

export { summarizeEntry };
