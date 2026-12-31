/* @layer renderer-hud @kind logic */
import { kanaEdgeKeys } from './kana-edge-keys';
import { KANA_PAGE, KANA_ROWS, KANA_WIDTH } from './kana-keyboard.constants';
import { kanaSide } from './kana-side';
import type { KeyboardState, LetterWords, NameKeyboard } from './name-keyboard.type';

const kanaKeyboard = (words: LetterWords, state: KeyboardState): NameKeyboard => {
  const kana = state.shift === 'held' ? KANA_PAGE.katakana : KANA_PAGE.hiragana;
  return {
    keys: [...kanaSide(words, state), ...kanaEdgeKeys(state)],
    wide: KANA_WIDTH, tall: KANA_ROWS + 1, page: state.side === 'numbers' ? KANA_PAGE.latin : kana,
  };
};

export { kanaKeyboard };
