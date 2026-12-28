/* @layer shared-game @kind logic */
import { CUT_MARK, KANA, NAME_LIMIT } from './hint-lines.constants';

const cutWord = (word: string): string => {
  const letters = [...word];
  if (letters.length <= NAME_LIMIT || KANA.test(word)) return word;
  return `${letters.slice(0, NAME_LIMIT).join('')}${CUT_MARK}`;
};

const cutWords = (text: string): string => text.split(' ').filter((word) => word !== '').map(cutWord).join(' ');

export { cutWords };
