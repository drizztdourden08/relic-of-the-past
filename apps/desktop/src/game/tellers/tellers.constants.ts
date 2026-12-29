/* @layer bridge-wasm @kind constants */
import type { TellerHelp } from '@rotp/randomizer';

const REPORT = { asked: 0, answered: 1, ended: 2 } as const;

const NO_AREA = -1;
const NO_ITEM = -1;
const MOST_TELLERS = 4;

const ROWS_PER_PAGE = 2;
const EMPTY_ROW = ' ';

const SOLD_AT: Readonly<Record<TellerHelp, number>> = { reading: 0, hint: 1, clear: 2, way: 3 };
const MOST_SOLD = 255;

const WAY_WORD = 4;
const TOLD_WORDS: readonly number[] = [6, 8, 10];
const BYTE = 256;

const TRIED_WAYS = 8;
const SHORT_STAY_MS = 300_000;

export { BYTE, EMPTY_ROW, MOST_SOLD, MOST_TELLERS, NO_AREA, NO_ITEM, REPORT, ROWS_PER_PAGE, SHORT_STAY_MS, SOLD_AT, TOLD_WORDS, TRIED_WAYS, WAY_WORD };
