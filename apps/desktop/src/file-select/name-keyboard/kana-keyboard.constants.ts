/* @layer renderer-hud @kind constants */
import { KEY_KIND } from './name-keyboard.constants';

const KANA_COLUMNS: readonly string[] = [
  'あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や ゆ よ', 'らりるれろ', 'わをん ー',
];

const LATIN_ROWS: readonly string[] = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM', 'ー~'];

const MARK_KEYS: readonly { id: string; letter: string; kind: number }[] = [
  { id: 'voiced', letter: '゛', kind: KEY_KIND.mark }, { id: 'half-voiced', letter: '゜', kind: KEY_KIND.mark },
  { id: 'small', letter: '小', kind: KEY_KIND.letter },
];

const KANA_PAGE = { hiragana: 4, katakana: 5, latin: 6 } as const;
const KANA_ROWS = 5;
const MARKS_AT = 10.25;
const MARK_KEY = 1.5;
const KANA_WIDTH = MARKS_AT + MARK_KEY;
const SIDE_KEY = 2;
const KANA_END_KEY = 3;

const FIRST_HIRAGANA = 0x3041;
const LAST_HIRAGANA = 0x3096;
const TO_KATAKANA = 0x60;

export {
  FIRST_HIRAGANA, KANA_COLUMNS, KANA_END_KEY, KANA_PAGE, KANA_ROWS, KANA_WIDTH, LAST_HIRAGANA, LATIN_ROWS, MARKS_AT, MARK_KEY, MARK_KEYS,
  SIDE_KEY, TO_KATAKANA,
};
