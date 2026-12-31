/* @layer bridge-wasm @kind logic */
import { codeOfWord } from './code-of-word';
import { letterOfWord } from './letter-of-word';
import { THIN_STROKE_CODE } from './name-letters.constants';

const lettersOfWords = (words: readonly number[], tileLanguage: string | null): string[] => {
  const letters = words.map((word) => letterOfWord(word, tileLanguage));
  const hasSmall = letters.some((letter) => letter !== letter.toUpperCase());
  return letters.map((letter, i) => (i > 0 && hasSmall && codeOfWord(words[i] ?? 0) === THIN_STROKE_CODE ? 'l' : letter));
};

export { lettersOfWords };
