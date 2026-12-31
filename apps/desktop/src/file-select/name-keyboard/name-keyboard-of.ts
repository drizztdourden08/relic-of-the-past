/* @layer renderer-hud @kind logic */
import type { NameGrid } from '@rotp/game-core';
import { edgeKeys } from './edge-keys';
import { kanaKeyboard } from './kana-keyboard';
import { letterSide } from './letter-side';
import { letterWords } from './letter-words';
import { KANA_MARK, KEYBOARD_WIDTH, NUMBERS_PAGE, SHIFT_PAGES } from './name-keyboard.constants';
import { numberSide } from './number-side';
import type { KeyboardState, NameKeyboard } from './name-keyboard.type';

const nameKeyboardOf = (grid: NameGrid, language: string | null, state: KeyboardState): NameKeyboard => {
  const words = letterWords(grid, language);
  if (words.has(KANA_MARK)) return kanaKeyboard(words, state);
  const isNumbers = state.side === 'numbers';
  const keys = isNumbers ? numberSide(words) : letterSide(words, state.shift !== 'off', language);
  const last = Math.max(0, ...keys.map(({ y }) => y)) + 1;
  return { keys: [...keys, ...edgeKeys(state, last)], wide: KEYBOARD_WIDTH, tall: last + 1, page: isNumbers ? NUMBERS_PAGE : SHIFT_PAGES[state.shift] };
};

export { nameKeyboardOf };
