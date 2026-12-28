/* @layer shared-run @kind logic */
import { CODE_ALPHABET, CODE_GROUP, CODE_HEX_DIGITS, CODE_LENGTH } from './code.constants';

const shortCode = (link: string): string => {
  let rest = BigInt(`0x${link.slice(0, CODE_HEX_DIGITS).padEnd(CODE_HEX_DIGITS, '0')}`);
  const base = BigInt(CODE_ALPHABET.length);
  const digits: string[] = [];
  for (let i = 0; i < CODE_LENGTH; i += 1) {
    digits.unshift(CODE_ALPHABET[Number(rest % base)] ?? '0');
    rest /= base;
  }
  const groups: string[] = [];
  for (let i = 0; i < CODE_LENGTH; i += CODE_GROUP) groups.push(digits.slice(i, i + CODE_GROUP).join(''));
  return groups.join('-');
};

export { shortCode };
