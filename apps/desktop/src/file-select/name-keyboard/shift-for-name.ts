/* @layer renderer-hud @kind logic */
import type { KeyboardState } from './name-keyboard.type';

const shiftForName = (keyboard: KeyboardState, isEmpty: boolean): KeyboardState => (
  keyboard.shift === 'held' ? keyboard : { ...keyboard, shift: isEmpty ? 'once' : 'off' }
);

export { shiftForName };
