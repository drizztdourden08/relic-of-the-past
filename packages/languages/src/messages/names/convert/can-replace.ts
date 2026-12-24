/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import { brokenParts } from './broken-parts';
import type { NameMatch } from './convert.type';

const stillReads = (tokens: Token[], { tokenIndex, at, text }: NameMatch): boolean => {
  const token = tokens[tokenIndex];
  return token?.t === 'text' && token.v.startsWith(text, at);
};

const stillSplits = (tokens: Token[], match: NameMatch): boolean => {
  const [before, token, after] = tokens.slice(match.tokenIndex, match.tokenIndex + 3);
  const [head, tail] = brokenParts(match);
  return before?.t === 'text' && token?.t === 'break' && after?.t === 'text'
    && before.v.slice(match.at) === head && after.v.startsWith(tail);
};

const canReplace = (tokens: Token[], match: NameMatch): boolean => (
  match.broken ? stillSplits(tokens, match) : stillReads(tokens, match)
);

export { canReplace };
