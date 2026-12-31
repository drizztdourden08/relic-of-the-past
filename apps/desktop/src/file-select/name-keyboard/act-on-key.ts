/* @layer renderer-hud @kind logic */
import { nameEntry } from '@rotp/game-core';
import type { FilesView } from '../file-select.type';
import { afterLetter } from './after-letter';
import { KEY_ACTS } from './key-acts.constants';
import { BOX_KEY, FRESH_KEYBOARD } from './name-keyboard.constants';
import { nameKeyboardOf } from './name-keyboard-of';
import type { KeyboardState } from './name-keyboard.type';
import { writeLetter } from './write-letter';

const letterOf = ({ grid, language }: FilesView, keyboard: KeyboardState, key: string): string => (
  (grid && nameKeyboardOf(grid, language, keyboard).keys.find(({ id }) => id === key)?.letter) ?? ''
);

const actOnKey = (view: FilesView, key: string): KeyboardState => {
  const keyboard = { ...(view.keyboard ?? FRESH_KEYBOARD), pending: '' };
  const act = KEY_ACTS[key];
  if (act) return act(view, keyboard);
  const box = BOX_KEY.exec(key)?.[1];
  if (box !== undefined) {
    nameEntry.moveTo(Number(box) - 1);
    return keyboard;
  }
  const letter = letterOf(view, keyboard, key);
  return letter !== '' && writeLetter(view, letter) ? afterLetter(keyboard) : keyboard;
};

export { actOnKey };
