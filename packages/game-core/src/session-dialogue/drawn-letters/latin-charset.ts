/* @layer shared-game @kind logic */
import { GAME_ROM_LANGUAGE, kLanguages } from '@rotp/asset-extraction';
import { alphabetChars, dialogueCharsetOf, letterText, tableLettersOf } from '@rotp/game-data';
import type { DialogueCharset } from '@rotp/game-data';
import { LETTER_WIDTH_PX } from './drawn-letters.constants';

const latinCharset = (text: string): DialogueCharset => {
  const alphabet = kLanguages[GAME_ROM_LANGUAGE]?.alphabet ?? [];
  const letters = tableLettersOf([letterText(text)], alphabetChars(alphabet), text.length);
  return dialogueCharsetOf(alphabet, new Uint8Array(alphabet.length).fill(LETTER_WIDTH_PX), [], letters.map((char, index) => ({ char, index, width: LETTER_WIDTH_PX })));
};

export { latinCharset };
