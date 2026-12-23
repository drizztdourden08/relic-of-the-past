/* @layer renderer-lib @kind logic */
import type { InputManager } from './input-manager';
import { isShellKeyTarget } from './is-shell-key-target';

const claimShellKey = (m: InputManager, e: KeyboardEvent): boolean => {
  const follows = e.repeat || e.type === 'keypress';
  const claimed = isShellKeyTarget(e.target) || (follows && m.shellKeys.has(e.code));
  if (claimed) m.shellKeys.add(e.code);
  else m.shellKeys.delete(e.code);
  return claimed;
};

export { claimShellKey };
