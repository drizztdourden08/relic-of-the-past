/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import { breakSite } from './break-site';
import type { NameMatch } from './convert.type';

const stillReads = (tokens: Token[], { tokenIndex, at, text }: NameMatch): boolean => {
  const token = tokens[tokenIndex];
  return token?.t === 'text' && token.v.startsWith(text, at);
};

const stillSplits = (tokens: Token[], { entryId, tokenIndex, at, broken }: NameMatch): boolean => {
  const site = breakSite({ id: entryId, tokens }, tokenIndex);
  return site !== null && site.breakId === broken?.breakId
    && site.before.slice(at) === broken.head && site.after.startsWith(broken.tail);
};

const canReplace = (tokens: Token[], match: NameMatch): boolean => (
  match.broken ? stillSplits(tokens, match) : stillReads(tokens, match)
);

export { canReplace };
