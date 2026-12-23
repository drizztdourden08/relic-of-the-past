/* @layer renderer-lib @kind logic */
import { SHELL_SELECTOR } from './is-shell-key-target.constants';

const isShellKeyTarget = (target: EventTarget | null): boolean =>
  target instanceof Element && target.closest(SHELL_SELECTOR) !== null;

export { isShellKeyTarget };
