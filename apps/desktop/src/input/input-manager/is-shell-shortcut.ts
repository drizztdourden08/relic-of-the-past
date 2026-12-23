/* @layer renderer-lib @kind logic */
import { isTextInput } from '@rotp/input-mapping';
import { FUNCTION_KEY, SHELL_OWN_KEYS } from './is-shell-shortcut.constants';

const isShellShortcut = (e: KeyboardEvent): boolean => {
  if (e.metaKey || SHELL_OWN_KEYS.has(e.code) || isTextInput(e.target)) return false;
  return e.ctrlKey || e.altKey || FUNCTION_KEY.test(e.code);
};

export { isShellShortcut };
