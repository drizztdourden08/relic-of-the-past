/* @layer renderer-hud @kind logic */
import { FIRST_HIRAGANA, LAST_HIRAGANA, TO_KATAKANA } from './kana-keyboard.constants';

const toHiragana = (letter: string): string => {
  const code = (letter.codePointAt(0) ?? 0) - TO_KATAKANA;
  return code >= FIRST_HIRAGANA && code <= LAST_HIRAGANA ? String.fromCodePoint(code) : letter;
};

export { toHiragana };
