/* @layer renderer-lib @kind logic */
import type { InputManager } from './input-manager';
import { isShellShortcut } from './is-shell-shortcut';

const fireShellShortcut = (m: InputManager, e: KeyboardEvent): void => {
  const isFreshPress = e.type === 'keydown' && !e.repeat && !e.defaultPrevented;
  if (!isFreshPress || m.inputSuppressed || !isShellShortcut(e)) return;
  if (!m.functionActions.handleKeyDown(e.code, e.shiftKey, e.ctrlKey, e.altKey)) return;
  m.allPressedKeys.add(e.code);
  e.preventDefault();
};

export { fireShellShortcut };
