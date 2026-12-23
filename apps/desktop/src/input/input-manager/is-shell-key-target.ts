/* @layer renderer-lib @kind logic */
const SHELL_SELECTOR = '[role="banner"], [role="menu"]';

const isShellKeyTarget = (target: EventTarget | null): boolean =>
  target instanceof Element && target.closest(SHELL_SELECTOR) !== null;

export { isShellKeyTarget };
