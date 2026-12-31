/* @layer renderer-hud @kind logic */
import { letterOfWord } from '@rotp/game-core';
import type { NameGrid } from '@rotp/game-core';
import type { LetterWords } from './name-keyboard.type';

const letterWords = ({ cells }: NameGrid, language: string | null): LetterWords => {
  const words = new Map<string, number>();
  for (const { kind, word } of cells) {
    const letter = kind === 'letter' ? letterOfWord(word, language).trim() : '';
    if (letter !== '' && !words.has(letter)) words.set(letter, word);
  }
  const stroke = words.get('I');
  if (stroke !== undefined && words.has('a') && !words.has('l')) words.set('l', stroke);
  return words;
};

export { letterWords };
