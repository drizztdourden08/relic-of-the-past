/* @layer renderer-app @kind constants */
const CHECKS_ROOM = { width: 360, count: 62, row: 52, narrow: 240 } as const;

const AREA_ROOM = { letter: 7.5, lineLetters: 22, counts: 44, row: 30, tallRow: 44, gap: 12, edge: 20, most: 6 } as const;

const WIDE_LETTERS = /[\u3000-\u9fff\uff00-\uffef]/g;

const LEAST_SHARE = 0.015;

const AREA_COLUMNS_VARIABLE = '--stream-area-columns';

const AREA_ROWS_VARIABLE = '--stream-area-rows';

export { AREA_COLUMNS_VARIABLE, AREA_ROOM, AREA_ROWS_VARIABLE, CHECKS_ROOM, LEAST_SHARE, WIDE_LETTERS };
