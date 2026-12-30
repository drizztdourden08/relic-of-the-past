/* @layer bridge-wasm @kind logic */
import { FIRST_DIGIT_TILE } from '../../save-file/offline-player-name.constants';
import { codeOfWord } from './code-of-word';
import { letterOfWord } from './letter-of-word';
import { EUROPEAN_CODES, FIRST_EUROPEAN_CODE } from './name-letters.constants';

const isEuropean = (word: number): boolean => {
  const code = codeOfWord(word);
  return EUROPEAN_CODES.has(code) || (code >= FIRST_EUROPEAN_CODE && code < FIRST_DIGIT_TILE);
};

const nameOfWords = (words: readonly number[], tileLanguage: string | null): string => {
  const language = words.some(isEuropean) ? tileLanguage : null;
  return words.map((word) => letterOfWord(word, language)).join('').trimEnd();
};

export { nameOfWords };
