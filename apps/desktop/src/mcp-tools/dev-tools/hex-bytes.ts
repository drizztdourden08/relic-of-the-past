/* @layer renderer-app @kind logic */
const HEX_PAIR = /^[0-9a-f]{2}$/i;
const BYTE_HEX_DIGITS = 2;

/** Bytes as text and back: `0a ff 12`, pairs separated by spaces or commas. */
const hexBytes = {
  format: (bytes: ArrayLike<number>): string =>
    Array.from(bytes, (byte) => byte.toString(16).padStart(BYTE_HEX_DIGITS, '0')).join(' '),

  parse: (text: string): number[] | undefined => {
    const pairs = text.trim().split(/[\s,]+/).filter((pair) => pair !== '');
    if (pairs.length === 0 || !pairs.every((pair) => HEX_PAIR.test(pair))) return undefined;
    return pairs.map((pair) => Number.parseInt(pair, 16));
  },
};

export { hexBytes };
