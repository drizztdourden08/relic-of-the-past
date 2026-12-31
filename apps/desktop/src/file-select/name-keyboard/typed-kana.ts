/* @layer renderer-hud @kind logic */
import type { FilesView } from '../file-select.type';
import { MARK_KEYS } from './kana-keyboard.constants';
import type { KeyboardState } from './name-keyboard.type';
import { ROMAJI_KEY } from './romaji.constants';
import { stepRomaji } from './step-romaji';
import { typeKanaKey } from './type-kana-key';
import { TYPED_KANA_KEYS, TYPED_KEYS } from './typed-key.constants';
import { writeKana } from './write-kana';
import { writeLetter } from './write-letter';

const typedKana = (view: FilesView, keyboard: KeyboardState, typed: string): KeyboardState => {
  const key = TYPED_KEYS.get(typed) ?? TYPED_KANA_KEYS.get(typed) ?? MARK_KEYS.find(({ letter }) => letter === typed)?.id;
  if (key !== undefined) return typeKanaKey(view, keyboard, key);
  if ([...typed].length !== 1) return keyboard;
  const roman = typed.toLowerCase();
  if (keyboard.side === 'numbers' || !ROMAJI_KEY.test(roman)) {
    writeLetter(view, typed);
    return { ...keyboard, pending: '' };
  }
  const { kana, pending } = stepRomaji(keyboard.pending, roman);
  writeKana(view, keyboard, kana);
  return { ...keyboard, pending };
};

export { typedKana };
