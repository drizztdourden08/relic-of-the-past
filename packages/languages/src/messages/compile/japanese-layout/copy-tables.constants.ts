/* @layer shared-game @kind constants */
const ASK_ROW = 6;

const OK_ROW = 22;

const QUIT_ROW = 25;

const SOURCE = { title: 3, from: 8, to: 10, ok: 22, quit: 24 } as const;

const HEADER_STRIPES = 2;

export { ASK_ROW, HEADER_STRIPES, OK_ROW, QUIT_ROW, SOURCE };
