/* @layer shared-game @kind logic */
import { TYPOGRAPHIC } from '../dialogue-text.constants';
import { JAPANESE_SPELLING } from './drawn-letters.constants';

const plainOf = (char: string): string => TYPOGRAPHIC.get(char.codePointAt(0) ?? 0) ?? char;

const japaneseSpelling = (text: string): string => {
  const plain = [...text.normalize('NFKD').replace(/\p{M}/gu, '')].map(plainOf).join('').toUpperCase();
  return [...plain].map((char) => JAPANESE_SPELLING.get(char) ?? char).join('');
};

export { japaneseSpelling };
