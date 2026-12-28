/* @layer renderer-lib @kind logic */
const CHUNK = 0x8000;

const bytesText = {
  write: (bytes: Uint8Array): string => {
    const parts: string[] = [];
    for (let at = 0; at < bytes.length; at += CHUNK) parts.push(String.fromCharCode(...bytes.subarray(at, at + CHUNK)));
    return btoa(parts.join(''));
  },
  read: (text: string): Uint8Array => Uint8Array.from(atob(text), (letter) => letter.charCodeAt(0)),
};

export { bytesText };
