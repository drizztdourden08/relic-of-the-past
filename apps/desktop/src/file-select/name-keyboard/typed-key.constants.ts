/* @layer renderer-hud @kind constants */
const TYPED_KEYS: ReadonlyMap<string, string> = new Map([
  ['Backspace', 'erase'], ['Enter', 'end'], ['Escape', 'back'], ['ArrowLeft', 'left'], ['ArrowRight', 'right'], [' ', 'space'],
]);

const TYPED_KANA_KEYS: ReadonlyMap<string, string> = new Map([['Shift', 'shift'], ['Tab', 'numbers']]);

const KEYS_AT_THE_CURSOR: ReadonlySet<string> = new Set(['left', 'right', 'voiced', 'half-voiced', 'small']);

const IME_KEYS: ReadonlySet<string> = new Set(['Process', 'Unidentified']);

const CODE_LETTER = /^Key([A-Z])$/;

const FUNCTION_KEY = /^F\d+$/;

export { CODE_LETTER, FUNCTION_KEY, IME_KEYS, KEYS_AT_THE_CURSOR, TYPED_KANA_KEYS, TYPED_KEYS };
