/* @layer shared-storage @kind logic */
import type { Token } from '../../messages';
import type { RefToken } from '../../messages/tokens/parse-ref.type';
import { MARK, SLOT } from './entry-pattern.constants';
import type { EntryPattern } from './entry-pattern.type';
import { flatText } from './flat-text';

const escapePattern = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const entryPattern = (tokens: Token[]): EntryPattern | null => {
  const refs = tokens.filter((token): token is RefToken => token.t === 'ref');
  if (refs.length === 0) return null;
  const flat = flatText(tokens);
  if (flat.includes(`${SLOT}${SLOT}`) || flat.includes(`${SLOT} ${SLOT}`)) return null;
  const source = escapePattern(flat).replace(/ /g, '\\s+').replaceAll(SLOT, `([^${MARK}]+?)`);
  return { pattern: new RegExp(`^${source}$`), refs };
};

export { entryPattern };
