/* @layer renderer-hud @kind logic */
import type { KeyboardState } from './name-keyboard.type';

const afterLetter = (keyboard: KeyboardState): KeyboardState => (keyboard.shift === 'once' ? { ...keyboard, shift: 'off' } : keyboard);

export { afterLetter };
