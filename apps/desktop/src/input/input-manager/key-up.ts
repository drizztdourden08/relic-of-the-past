/* @layer renderer-lib @kind logic */
import type { InputManager } from './input-manager';

const keyUp = (m: InputManager, e: KeyboardEvent): void => {
  const wasHeld = m.allPressedKeys.delete(e.code);
  const shellOnly = m.shellKeys.delete(e.code) && !wasHeld;
  if (m.keyboardMap.has(e.code)) {
    m.keyStates.set(e.code, false);
  }
  if (!m.inputSuppressed && !shellOnly) {
    m.functionActions.handleKeyUp(e.code);
  }
};

export { keyUp };
