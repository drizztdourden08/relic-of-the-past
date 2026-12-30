/* @layer shared-run @kind logic */
import { HASH_PRIME, HASH_START } from './hash.constants';

const hashOfBytes = (bytes: Uint8Array): number => {
  let hash = HASH_START;
  for (const value of bytes) hash = Math.imul(hash ^ value, HASH_PRIME);
  return hash >>> 0;
};

export { hashOfBytes };
