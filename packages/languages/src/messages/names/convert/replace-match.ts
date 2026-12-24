/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import { breakSite } from './break-site';
import type { NameMatch } from './convert.type';

const textTokens = (...parts: string[]): Token[] =>
  parts.filter((part) => part.length > 0).map((part): Token => ({ t: 'text', v: part }));

const stillReads = (tokens: Token[], { tokenIndex, at, text }: NameMatch): boolean => {
  const token = tokens[tokenIndex];
  return token?.t === 'text' && token.v.startsWith(text, at);
};

const replaceInText = (tokens: Token[], match: NameMatch, ref: Token): void => {
  const token = tokens[match.tokenIndex];
  if (token?.t !== 'text') return;
  const end = match.at + match.text.length;
  tokens.splice(match.tokenIndex, 1, ...textTokens(token.v.slice(0, match.at)), ref, ...textTokens(token.v.slice(end)));
};

const stillSplits = (tokens: Token[], { entryId, tokenIndex, at, broken }: NameMatch): boolean => {
  const site = breakSite({ id: entryId, tokens }, tokenIndex);
  return site !== null && site.breakId === broken?.breakId
    && site.before.slice(at) === broken.head && site.after.startsWith(broken.tail);
};

const replaceAcrossBreak = (tokens: Token[], { entryId, tokenIndex, at, broken }: NameMatch, ref: Token): void => {
  const site = breakSite({ id: entryId, tokens }, tokenIndex);
  if (!site || !broken) return;
  const parts = [...textTokens(site.before.slice(0, at)), ref, ...textTokens(site.after.slice(broken.tail.length))];
  tokens.splice(tokenIndex, site.afterIndex - tokenIndex + 1, ...parts);
};

const canReplace = (tokens: Token[], match: NameMatch): boolean => (
  match.broken ? stillSplits(tokens, match) : stillReads(tokens, match)
);

const replaceMatch = (tokens: Token[], match: NameMatch, ref: Token): void => {
  if (match.broken) replaceAcrossBreak(tokens, match, ref);
  else replaceInText(tokens, match, ref);
};

export { canReplace, replaceMatch };
