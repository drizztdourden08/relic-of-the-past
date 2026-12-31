/* @layer renderer-hud @kind logic */
import type { FilesView } from '../file-select.type';
import { actOnKey } from './act-on-key';
import { afterLetter } from './after-letter';
import { hasKana } from './has-kana';
import { FRESH_KEYBOARD } from './name-keyboard.constants';
import type { KeyboardState } from './name-keyboard.type';
import { typedKana } from './typed-kana';
import { TYPED_KEYS } from './typed-key.constants';
import { writeLetter } from './write-letter';

const typedKey = (view: FilesView, typed: string): KeyboardState => {
  const { keyboard = FRESH_KEYBOARD } = view;
  if (hasKana(view)) return { ...typedKana(view, keyboard, typed), isTyped: true };
  const key = TYPED_KEYS.get(typed);
  if (key) return { ...actOnKey(view, key), isTyped: true };
  const isWritten = [...typed].length === 1 && writeLetter(view, typed);
  return { ...(isWritten ? afterLetter(keyboard) : keyboard), isTyped: true };
};

export { typedKey };
