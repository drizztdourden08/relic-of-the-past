/* @layer renderer-lib @kind logic */
import type { InputManager } from './input-manager';
import { isTextInput } from '@rotp/input-mapping';
import { claimShellKey } from './claim-shell-key';

const guardKeys = (m: InputManager, e: KeyboardEvent): void => {
  if (e.code === 'Escape' || e.key === 'Escape') return;
  if (claimShellKey(m, e) || isTextInput(e.target) || m.inputSuppressed) {
    e.stopPropagation();
  }
};

export { guardKeys };
