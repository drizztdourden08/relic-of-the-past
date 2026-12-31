/* @layer renderer-hud @kind constants */
import type { PauseMark, PauseMarkId } from './PauseText.type';

const GLYPH_SIZE = 8;

const AMPERSAND_COLUMNS = 2;

const PAUSE_FOCUS_COLOR = '#00d800';

const PAUSE_DIM_OPACITY = 0.45;

const GLYPH_GRID = 8;
const MARK_INK = '#ffffff';
const MARK_TOP = -2;
const MARK_ROWS = 11;
const MARK_RISE = 2;

const ASCII_END = 0x80;

const PAUSE_MARKS: Record<PauseMarkId, PauseMark> = {
  acute: { raised: true, pixels: [[4, -2], [3, -1]] },
  grave: { raised: true, pixels: [[3, -2], [4, -1]] },
  circumflex: { raised: true, pixels: [[3, -2], [4, -2], [2, -1], [5, -1]] },
  caron: { raised: true, pixels: [[2, -2], [5, -2], [3, -1], [4, -1]] },
  diaeresis: { raised: true, pixels: [[2, -1], [5, -1]] },
  tilde: { raised: true, pixels: [[3, -2], [5, -2], [2, -1], [4, -1]] },
  ring: { raised: true, pixels: [[3, -2], [4, -2], [3, -1], [4, -1]] },
  dot: { raised: true, pixels: [[3, -1], [4, -1]] },
  cedilla: { raised: false, pixels: [[4, 7], [3, 8]] },
  ogonek: { raised: false, pixels: [[4, 7], [5, 8]] },
  stroke: { raised: false, pixels: [[3, 3], [0, 4]] },
};

const MARK_OF_COMBINING: Readonly<Record<string, PauseMarkId>> = {
  '\u0301': 'acute',
  '\u0300': 'grave',
  '\u0302': 'circumflex',
  '\u030c': 'caron',
  '\u0308': 'diaeresis',
  '\u0303': 'tilde',
  '\u030a': 'ring',
  '\u0307': 'dot',
  '\u0327': 'cedilla',
  '\u0328': 'ogonek',
  '\u0335': 'stroke',
};

const STROKED_LETTERS: Readonly<Record<string, string>> = { '\u0141': 'L\u0335' };

const DRAWN_IN_BOTH = /^font-(?=letter-|level-)/;

const KANA_OR_KANJI = /[\u3040-\u30ff\u3400-\u9fff\uff66-\uff9f]/;

export {
  AMPERSAND_COLUMNS, ASCII_END, DRAWN_IN_BOTH, GLYPH_GRID, GLYPH_SIZE, KANA_OR_KANJI, MARK_INK, MARK_OF_COMBINING, MARK_RISE,
  MARK_ROWS, MARK_TOP, PAUSE_DIM_OPACITY, PAUSE_FOCUS_COLOR, PAUSE_MARKS, STROKED_LETTERS,
};
