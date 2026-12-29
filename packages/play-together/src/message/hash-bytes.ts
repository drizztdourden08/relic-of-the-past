/* @layer shared-together @kind logic */
import { HASH_BYTES } from './message.constants';

const HEX_PER_BYTE = 2;

const hashToBytes = (hash: string): Uint8Array<ArrayBuffer> =>
  Uint8Array.from({ length: HASH_BYTES }, (_, i) => Number.parseInt(hash.slice(i * HEX_PER_BYTE, (i + 1) * HEX_PER_BYTE), 16));

const bytesToHash = (bytes: Uint8Array): string =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(HEX_PER_BYTE, '0')).join('');

export { bytesToHash, hashToBytes };
