/* @layer renderer-app @kind logic */
import { BYTE_HEX_DIGITS, HEX_PAIR } from './dev-tools.constants';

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
