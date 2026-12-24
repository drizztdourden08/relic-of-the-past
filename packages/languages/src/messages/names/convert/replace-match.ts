/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import { brokenParts } from './broken-parts';
import type { NameMatch } from './convert.type';

const textTokens = (...parts: string[]): Token[] =>
  parts.filter((part) => part.length > 0).map((part): Token => ({ t: 'text', v: part }));

const replaceInText = (tokens: Token[], match: NameMatch, ref: Token): void => {
  const token = tokens[match.tokenIndex];
  if (token?.t !== 'text') return;
  const end = match.at + match.text.length;
  tokens.splice(match.tokenIndex, 1, ...textTokens(token.v.slice(0, match.at)), ref, ...textTokens(token.v.slice(end)));
};

const replaceAcrossBreak = (tokens: Token[], match: NameMatch, ref: Token): void => {
  const [before, , after] = tokens.slice(match.tokenIndex, match.tokenIndex + 3);
  if (before?.t !== 'text' || after?.t !== 'text') return;
  const [, tail] = brokenParts(match);
  tokens.splice(match.tokenIndex, 3, ...textTokens(before.v.slice(0, match.at)), ref, ...textTokens(after.v.slice(tail.length)));
};

const replaceMatch = (tokens: Token[], match: NameMatch, ref: Token): void => {
  if (match.broken) replaceAcrossBreak(tokens, match, ref);
  else replaceInText(tokens, match, ref);
};

export { replaceMatch };
