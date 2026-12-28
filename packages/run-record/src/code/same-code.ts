/* @layer shared-run @kind logic */
import { CODE_ALPHABET, CODE_LENGTH, CODE_LOOKALIKES } from './code.constants';

const plainCode = (text: string): string =>
  [...text.toUpperCase()]
    .map((letter) => CODE_LOOKALIKES[letter] ?? letter)
    .filter((letter) => CODE_ALPHABET.includes(letter))
    .join('');

const sameCode = (typed: string, code: string): boolean => {
  const plain = plainCode(typed);
  return plain.length === CODE_LENGTH && plain === plainCode(code);
};

export { sameCode };
