/* @layer shared-asset-extraction @kind logic */
import { BUTTON_AFTER_WORD, BUTTON_OF_LETTER, DIGIT_LETTERS, LATIN_Y } from './cyrillic-spelling.constants';

const cyrillicSpelling = (text: string): string => {
  const spelled = DIGIT_LETTERS.reduce((line, [pattern, letter]) => line.replace(pattern, letter), text);
  return spelled
    .replace(BUTTON_AFTER_WORD, (_, before: string, letter: string) => `${before}${BUTTON_OF_LETTER.get(letter) ?? letter}`)
    .replace(LATIN_Y, '[Y]');
};

export { cyrillicSpelling };
