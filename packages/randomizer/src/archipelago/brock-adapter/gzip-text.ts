/* @layer shared-game @kind logic */
import { gzipSync, strToU8 } from 'fflate';

// No time stamp, so the same block gives the same text each time.
const gzipText = (text: string): string => (
  btoa(Array.from(gzipSync(strToU8(text), { mtime: 0 }), (byte) => String.fromCharCode(byte)).join(''))
);

export { gzipText };
