/* @layer renderer-lib @kind logic */
import { TEXT_CHUNK_BYTES } from './stream-stores.constants';

const bytesText = {
  write: (bytes: Uint8Array): string => {
    const parts: string[] = [];
    for (let at = 0; at < bytes.length; at += TEXT_CHUNK_BYTES) parts.push(String.fromCharCode(...bytes.subarray(at, at + TEXT_CHUNK_BYTES)));
    return btoa(parts.join(''));
  },
  read: (text: string): Uint8Array => Uint8Array.from(atob(text), (letter) => letter.charCodeAt(0)),
};

export { bytesText };
