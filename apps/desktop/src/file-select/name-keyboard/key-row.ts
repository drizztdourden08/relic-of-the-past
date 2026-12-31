/* @layer renderer-hud @kind logic */
import { KEYBOARD_WIDTH, KEY_KIND } from './name-keyboard.constants';
import type { NameKey } from './name-keyboard.type';

const keyRow = (letters: readonly string[], y: number, wide = 1, from?: number): NameKey[] => {
  const start = from ?? (KEYBOARD_WIDTH - letters.length * wide) / 2;
  return letters.map((letter, i) => ({ id: `key-${letter.toLowerCase()}`, kind: KEY_KIND.letter, letter, x: start + i * wide, y, wide, isOn: false }));
};

export { keyRow };
