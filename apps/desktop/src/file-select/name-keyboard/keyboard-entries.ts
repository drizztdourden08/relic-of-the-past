/* @layer renderer-hud @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import type { FilesView, NameLists } from '../file-select.type';
import { nameBoxes } from '../name-boxes';
import { FRESH_KEYBOARD, NUMBERS_PAGE, PLAIN_LETTERS, SHIFT_PAGES } from './name-keyboard.constants';
import { nameKeyboardOf } from './name-keyboard-of';
import type { NameKey } from './name-keyboard.type';

const firstLetter = (keys: readonly NameKey[]): number => Math.max(0, keys.findIndex(({ letter }) => PLAIN_LETTERS.has(letter.toLowerCase())));

const keyEntry = ({ id, kind, letter, x, y, wide, isOn }: NameKey, index: number, all: readonly NameKey[]): HudMenuEntry => ({
  id,
  numbers: { letter_x: x, letter_y: y, letter_wide: wide, letter_kind: kind, active: isOn ? 1 : 0, chosen: index === firstLetter(all) ? 1 : 0 },
  texts: { name: letter },
});

const keyboardEntries = (view: FilesView): NameLists => {
  const { grid, language, keyboard = FRESH_KEYBOARD } = view;
  const boxes = nameBoxes(view);
  if (!grid) return { letters: [], boxes, numbers: {} };
  const { keys, wide, tall } = nameKeyboardOf(grid, language, keyboard);
  return {
    boxes,
    letters: keys.map(keyEntry),
    numbers: { letters_wide: wide, letters_tall: tall, letter_page: keyboard.side === 'numbers' ? NUMBERS_PAGE : SHIFT_PAGES[keyboard.shift] },
  };
};

export { keyboardEntries };
