/* @layer shared-asset-extraction @kind logic */
import { HASH_PRIME, HASH_START } from './cyrillic.constants';

/** The FNV-1a number of a glyph, so a known drawing is told by a number and never by its pixels. */
const glyphHash = (key: string): number => {
  let hash = HASH_START;
  for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), HASH_PRIME);
  return hash >>> 0;
};

export { glyphHash };
