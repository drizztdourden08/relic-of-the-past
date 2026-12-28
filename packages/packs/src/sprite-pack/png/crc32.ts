/* @layer shared-storage @kind logic */
import { BITS, TABLE } from './crc32.constants';

const crc32 = (bytes: Uint8Array): number => {
  let sum = 0xffffffff;
  for (const byte of bytes) sum = (TABLE[(sum ^ byte) & 0xff] ?? 0) ^ (sum >>> BITS);
  return (sum ^ 0xffffffff) >>> 0;
};

export { crc32 };
