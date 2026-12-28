/* @layer renderer-app @kind constants */
const CHECKS_ROOM = { width: 360, count: 62, row: 52, areas: 82, narrow: 240 } as const;

const AREA_ROOM = { letter: 6.8, counts: 44, row: 30, gap: 12, edge: 16, most: 6 } as const;

const AREA_COLUMNS_VARIABLE = '--stream-area-columns';

const AREA_ROWS_VARIABLE = '--stream-area-rows';

export { AREA_COLUMNS_VARIABLE, AREA_ROOM, AREA_ROWS_VARIABLE, CHECKS_ROOM };
