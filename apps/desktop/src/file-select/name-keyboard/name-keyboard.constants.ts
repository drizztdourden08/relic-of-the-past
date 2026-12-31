/* @layer renderer-hud @kind constants */
import type { KeyboardState, ShiftState } from './name-keyboard.type';

const KEY_KIND = { letter: 0, end: 3, space: 4, shift: 6, numbers: 7, erase: 8, mark: 9 } as const;

const KEYBOARD_WIDTH = 10;

const EDGE_KEY = 1.5;
const END_KEY = 2.5;
const NUMBERS_KEY = 2;

const FRESH_KEYBOARD: KeyboardState = { side: 'letters', shift: 'once', at: null, isTyped: false, pending: '' };

const NEXT_SHIFT: Readonly<Record<ShiftState, ShiftState>> = { off: 'once', once: 'held', held: 'off' };

const NEXT_KANA_SHIFT: Readonly<Record<ShiftState, ShiftState>> = { off: 'held', once: 'held', held: 'off' };

const BOX_KEY = /^box-(\d)$/;

const BLANK_WORD = 0xa9;

const SHIFT_PAGES: Readonly<Record<ShiftState, number>> = { off: 0, once: 1, held: 2 };
const NUMBERS_PAGE = 3;
const KANA_MARK = 'あ';

const DIGITS = '1234567890';

const QWERTY: readonly string[] = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

const LETTER_ROWS: Readonly<Partial<Record<string, readonly string[]>>> = {
  de: ['qwertzuiop', 'asdfghjkl', 'yxcvbnm'],
  fr: ['azertyuiop', 'qsdfghjklm', 'wxcvbn'],
};

const PAD_ROWS: readonly string[] = ['789', '456', '123'];
const PAD_KEY = 1.8;
const SIGN_COLUMNS = 4;
const SIGNS_AT = 6;

const PLAIN_LETTERS: ReadonlySet<string> = new Set('abcdefghijklmnopqrstuvwxyz');

export {
  BLANK_WORD, BOX_KEY, DIGITS, EDGE_KEY, END_KEY, FRESH_KEYBOARD, KANA_MARK, KEYBOARD_WIDTH, KEY_KIND, LETTER_ROWS, NEXT_KANA_SHIFT, NEXT_SHIFT, NUMBERS_KEY,
  NUMBERS_PAGE, PAD_KEY, PAD_ROWS, PLAIN_LETTERS, QWERTY, SHIFT_PAGES, SIGNS_AT, SIGN_COLUMNS,
};
