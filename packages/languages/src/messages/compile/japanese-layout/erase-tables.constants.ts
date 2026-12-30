/* @layer shared-game @kind constants */
const SOURCE = { title: 3, first: 8, second: 10, ok: 22, quit: 24 } as const;

const ONE_LINE_ROW = 6;

const TWO_LINE_ROWS = [5, 7] as const;

const HIGH_TITLE_ROW = 2;

const OK_ROW = 21;

const QUIT_ROW = 25;

const CLEARED_STRIPES = 4;

export { CLEARED_STRIPES, HIGH_TITLE_ROW, OK_ROW, ONE_LINE_ROW, QUIT_ROW, SOURCE, TWO_LINE_ROWS };
