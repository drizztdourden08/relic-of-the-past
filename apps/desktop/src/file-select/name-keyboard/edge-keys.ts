/* @layer renderer-hud @kind logic */
import { EDGE_KEY, END_KEY, KEYBOARD_WIDTH, KEY_KIND, NUMBERS_KEY } from './name-keyboard.constants';
import type { KeyboardState, NameKey } from './name-keyboard.type';

const edgeKeys = ({ side, shift }: KeyboardState, last: number): NameKey[] => {
  const key = { letter: '', wide: EDGE_KEY, isOn: false };
  const shiftKey = { ...key, id: 'shift', kind: KEY_KIND.shift, x: 0, y: last - 1, isOn: shift !== 'off' };
  return [
    ...(side === 'letters' ? [shiftKey] : []),
    { ...key, id: 'erase', kind: KEY_KIND.erase, x: KEYBOARD_WIDTH - EDGE_KEY, y: last - 1 },
    { ...key, id: 'numbers', kind: KEY_KIND.numbers, x: 0, y: last, wide: NUMBERS_KEY },
    { ...key, id: 'space', kind: KEY_KIND.space, x: NUMBERS_KEY, y: last, wide: KEYBOARD_WIDTH - NUMBERS_KEY - END_KEY },
    { ...key, id: 'end', kind: KEY_KIND.end, x: KEYBOARD_WIDTH - END_KEY, y: last, wide: END_KEY },
  ];
};

export { edgeKeys };
