/* @layer renderer-lib @kind constants */
const FUNCTION_KEY = /^F\d{1,2}$/;

const SHELL_OWN_KEYS: ReadonlySet<string> = new Set([
  'Enter', 'NumpadEnter', 'Space', 'Tab', 'Escape', 'Home', 'End', 'PageUp', 'PageDown',
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
]);

export { FUNCTION_KEY, SHELL_OWN_KEYS };
