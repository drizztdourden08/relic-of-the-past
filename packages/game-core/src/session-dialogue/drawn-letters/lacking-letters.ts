/* @layer shared-game @kind logic */
import { letterText } from '@rotp/game-data';
import { JAPANESE_CODE } from '../../dialog/active-alphabet/active-alphabet.constants';
import { toDialogueText } from '../dialogue-text';
import { UNKNOWN } from '../dialogue-text.constants';
import { japaneseCharset } from '../japanese-charset';
import { latinCharset } from './latin-charset';

const PRIVATE_USE = /\p{Co}/u;

const lackingLetters = (text: string, language: string): string[] => {
  const charset = language === JAPANESE_CODE ? japaneseCharset() : latinCharset(text);
  const lacks = (char: string): boolean => PRIVATE_USE.test(char) || (char !== UNKNOWN && toDialogueText(char, charset).includes(UNKNOWN));
  return [...new Set(letterText(text))].filter(lacks);
};

export { lackingLetters };
