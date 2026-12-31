/* @layer renderer-hud @kind constants */
const TYPED_KEYS: ReadonlyMap<string, string> = new Map([
  ['Backspace', 'erase'], ['Enter', 'end'], ['Escape', 'back'], ['ArrowLeft', 'left'], ['ArrowRight', 'right'], [' ', 'space'],
]);

const FUNCTION_KEY = /^F\d+$/;

export { FUNCTION_KEY, TYPED_KEYS };
