/* @layer renderer-hud @kind logic */
import type { FilesView } from '../file-select.type';
import { actOnKey } from './act-on-key';
import { afterLetter } from './after-letter';
import { FRESH_KEYBOARD } from './name-keyboard.constants';
import type { KeyboardState } from './name-keyboard.type';
import { TYPED_KEYS } from './typed-key.constants';
import { writeLetter } from './write-letter';

const typedKey = (view: FilesView, typed: string): KeyboardState => {
  const { keyboard = FRESH_KEYBOARD } = view;
  const key = TYPED_KEYS.get(typed);
  if (key) return { ...actOnKey(view, key), isTyped: true };
  const isWritten = [...typed].length === 1 && writeLetter(view, typed);
  return { ...(isWritten ? afterLetter(keyboard) : keyboard), isTyped: true };
};

export { typedKey };
