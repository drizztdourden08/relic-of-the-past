/* @layer shared-storage @kind logic */
import type { Token } from '../../messages';
import type { RefToken } from '../../messages/tokens/parse-ref';

const MARK = '\uE000';
const SLOT = '\uE001';

type EntryPattern = { pattern: RegExp; refs: RefToken[] };

const flatToken = (token: Token): string => {
  if (token.t === 'text') return token.v;
  if (token.t === 'break') return ' ';
  if (token.t === 'ref') return SLOT;
  if (token.t === 'cmd') return `${MARK}${token.name}:${token.param ?? ''}${MARK}`;
  return `${MARK}${token.name}:${token.slot ?? ''}${MARK}`;
};

const flatText = (tokens: Token[]): string => tokens.map(flatToken).join('').replace(/\s+/g, ' ').trim();

const escapePattern = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const entryPattern = (tokens: Token[]): EntryPattern | null => {
  const refs = tokens.filter((token): token is RefToken => token.t === 'ref');
  if (refs.length === 0) return null;
  const flat = flatText(tokens);
  if (flat.includes(`${SLOT}${SLOT}`) || flat.includes(`${SLOT} ${SLOT}`)) return null;
  const source = escapePattern(flat).replace(/ /g, '\\s+').replaceAll(SLOT, `([^${MARK}]+?)`);
  return { pattern: new RegExp(`^${source}$`), refs };
};

export { entryPattern, flatText };
export type { EntryPattern };
