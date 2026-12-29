/* @layer shared-together @kind logic */
import { createSha256 } from '@rotp/run-record';
import { HASH_BYTES } from '../message/message.constants';

/** The name a sheet goes by between games: the first half of its SHA-256. */
const sheetHash = (sheet: Uint8Array): string => {
  const hasher = createSha256();
  hasher.update(sheet);
  return hasher.hex().slice(0, HASH_BYTES * 2);
};

export { sheetHash };
