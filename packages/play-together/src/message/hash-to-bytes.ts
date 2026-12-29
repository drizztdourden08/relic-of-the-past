/* @layer shared-together @kind logic */
import { HASH_BYTES, HEX_PER_BYTE } from './message.constants';

const hashToBytes = (hash: string): Uint8Array<ArrayBuffer> =>
  Uint8Array.from({ length: HASH_BYTES }, (_, i) => Number.parseInt(hash.slice(i * HEX_PER_BYTE, (i + 1) * HEX_PER_BYTE), 16));

export { hashToBytes };
