/* @layer shared-game @kind logic */
import { JAPANESE_SPELLING } from './drawn-letters.constants';

const japaneseSpelling = (text: string): string =>
  [...text.normalize('NFKD').replace(/\p{M}/gu, '').toUpperCase()].map((char) => JAPANESE_SPELLING.get(char) ?? char).join('');

export { japaneseSpelling };
