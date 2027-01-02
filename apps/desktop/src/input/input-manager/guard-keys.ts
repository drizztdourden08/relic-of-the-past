/* @layer renderer-lib @kind logic */
import type { InputManager } from './input-manager';
import { isTextInput } from '@rotp/input-mapping';
import { claimShellKey } from './claim-shell-key';
import { fireShellShortcut } from './fire-shell-shortcut';

const guardKeys = (m: InputManager, e: KeyboardEvent): void => {
  if (e.code === 'Escape' || e.key === 'Escape') return;
  if (isTextInput(e.target)) {
    e.stopPropagation();
    return;
  }
  if (!m.running) return;
  const claimed = claimShellKey(m, e);
  if (claimed) fireShellShortcut(m, e);
  if (claimed || m.inputSuppressed) {
    e.stopPropagation();
  }
};

export { guardKeys };
