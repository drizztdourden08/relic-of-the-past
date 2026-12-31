/* @layer renderer-hud @kind logic */
import type { FilesView } from '../file-select.type';
import type { KeyboardState } from './name-keyboard.type';
import { toKatakana } from './to-katakana';
import { writeLetter } from './write-letter';

const writeKana = (view: FilesView, { shift }: KeyboardState, kana: string): void => {
  for (const sign of kana) writeLetter(view, shift === 'held' ? toKatakana(sign) : sign);
};

export { writeKana };
