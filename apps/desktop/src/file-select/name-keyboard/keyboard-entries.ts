/* @layer renderer-hud @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import type { FilesView, NameLists } from '../file-select.type';
import { nameBoxes } from '../name-boxes';
import { BOX_KEY, FRESH_KEYBOARD, PLAIN_LETTERS } from './name-keyboard.constants';
import { nameKeyboardOf } from './name-keyboard-of';
import type { KeyboardState, NameKey } from './name-keyboard.type';

const firstLetter = (keys: readonly NameKey[]): number => Math.max(0, keys.findIndex(({ letter }) => PLAIN_LETTERS.has(letter.toLowerCase())));

const startAt = (keys: readonly NameKey[], at: string | null): number => {
  const held = keys.findIndex(({ id }) => id === at);
  return held < 0 && !BOX_KEY.test(at ?? '') ? firstLetter(keys) : held;
};

const keyEntry = ({ id, kind, letter, x, y, wide, isOn }: NameKey, isStart: boolean): HudMenuEntry => ({
  id,
  numbers: { letter_x: x, letter_y: y, letter_wide: wide, letter_kind: kind, active: isOn ? 1 : 0, chosen: isStart ? 1 : 0 },
  texts: { name: letter },
});

const boxEntry = (box: HudMenuEntry, { at, pending }: KeyboardState): HudMenuEntry => ({
  ...box,
  numbers: { ...box.numbers, chosen: box.id === at ? 1 : 0 },
  texts: { ...box.texts, name: box.numbers.here === 1 && pending !== '' ? pending : box.texts.name ?? '' },
});

const keyboardEntries = (view: FilesView): NameLists => {
  const { grid, language, keyboard = FRESH_KEYBOARD } = view;
  const boxes = nameBoxes(view).map((box) => boxEntry(box, keyboard));
  if (!grid) return { letters: [], boxes, numbers: {} };
  const { keys, wide, tall, page } = nameKeyboardOf(grid, language, keyboard);
  const start = startAt(keys, keyboard.at);
  return {
    boxes,
    letters: keys.map((key, i) => keyEntry(key, i === start)),
    numbers: { letters_wide: wide, letters_tall: tall, letter_page: page },
  };
};

export { keyboardEntries };
