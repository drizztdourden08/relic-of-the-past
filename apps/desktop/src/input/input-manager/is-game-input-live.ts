/* @layer renderer-lib @kind logic */
import type { InputManager } from './input-manager';
import { unfocusedInputAllowed } from './unfocused-input-allowed';
import { windowHasFocus } from './window-has-focus';

const isGameInputLive = ({ inputSuppressed }: InputManager): boolean => !inputSuppressed && (windowHasFocus() || unfocusedInputAllowed());

export { isGameInputLive };
