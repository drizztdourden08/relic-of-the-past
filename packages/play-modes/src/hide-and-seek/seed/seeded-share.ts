/* @layer package @kind logic */
import { HASH_PRIME, HASH_START, MIX_ONE, MIX_TWO, UINT32_SIZE } from './seed.constants';

const seededShare = (seed: string, use: string): number => {
  let hash = HASH_START;
  for (const sign of `${seed}\n${use}`) hash = Math.imul(hash ^ (sign.codePointAt(0) ?? 0), HASH_PRIME);
  hash = Math.imul(hash ^ (hash >>> 13), MIX_ONE);
  hash = Math.imul(hash ^ (hash >>> 16), MIX_TWO);
  return ((hash ^ (hash >>> 15)) >>> 0) / UINT32_SIZE;
};

export { seededShare };
