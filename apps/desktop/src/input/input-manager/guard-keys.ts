/* @layer renderer-lib @kind logic */
import type { InputManager } from './input-manager';
import { isTextInput } from '@rotp/input-mapping';
import { claimShellKey } from './claim-shell-key';
import { fireShellShortcut } from './fire-shell-shortcut';

const guardKeys = (m: InputManager, e: KeyboardEvent): void => {
  if (e.code === 'Escape' || e.key === 'Escape') return;
  const claimed = claimShellKey(m, e);
  if (claimed) fireShellShortcut(m, e);
  if (claimed || isTextInput(e.target) || m.inputSuppressed) {
    e.stopPropagation();
  }
};

export { guardKeys };
