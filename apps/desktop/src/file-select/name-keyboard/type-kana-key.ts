/* @layer renderer-hud @kind logic */
import type { FilesView } from '../file-select.type';
import { actOnKey } from './act-on-key';
import type { KeyboardState } from './name-keyboard.type';
import { NASAL } from './romaji.constants';
import { KEYS_AT_THE_CURSOR } from './typed-key.constants';
import { writeKana } from './write-kana';

const typeKanaKey = (view: FilesView, keyboard: KeyboardState, key: string): KeyboardState => {
  if (key === 'erase' && keyboard.pending !== '') return { ...keyboard, pending: keyboard.pending.slice(0, -1) };
  if (key === 'shift' && keyboard.side === 'numbers') return keyboard;
  if (keyboard.pending === 'n') {
    writeKana(view, keyboard, NASAL);
    if (KEYS_AT_THE_CURSOR.has(key)) return { ...keyboard, pending: '' };
  }
  return actOnKey({ ...view, keyboard }, key);
};

export { typeKanaKey };
