/* @layer bridge-wasm @kind logic */
import { japaneseAlphabet } from '../../dialog/active-alphabet/japanese-alphabet';
import { JAPANESE_CHOICE_INDENTS, JAPANESE_GLYPH_WIDTH_PX } from './japanese-charset.constants';
import type { DialogueCharset } from '@rotp/game-data';

const japaneseCharset = (): DialogueCharset => {
  const alphabet = japaneseAlphabet();
  return {
    alphabet,
    widths: new Uint8Array(alphabet.length).fill(JAPANESE_GLYPH_WIDTH_PX),
    extras: [],
    choiceIndents: JAPANESE_CHOICE_INDENTS,
  };
};

export { japaneseCharset };
