/* @layer shared-storage @kind logic */
import type { Token } from '../../messages';
import { MARK, SLOT } from './entry-pattern.constants';

const flatToken = (token: Token): string => {
  if (token.t === 'text') return token.v;
  if (token.t === 'break') return ' ';
  if (token.t === 'ref') return SLOT;
  if (token.t === 'cmd') return `${MARK}${token.name}:${token.param ?? ''}${MARK}`;
  return `${MARK}${token.name}:${token.slot ?? ''}${MARK}`;
};

const flatText = (tokens: Token[]): string => tokens.map(flatToken).join('').replace(/\s+/g, ' ').trim();

export { flatText };
