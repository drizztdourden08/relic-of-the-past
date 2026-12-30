/* @layer shared-game @kind logic */
import { gzipSync, strToU8 } from 'fflate';

const gzipText = (text: string): string => (
  btoa(Array.from(gzipSync(strToU8(text), { mtime: 0 }), (byte) => String.fromCharCode(byte)).join(''))
);

export { gzipText };
