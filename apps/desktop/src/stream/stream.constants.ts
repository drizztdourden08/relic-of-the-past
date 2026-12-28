/* @layer renderer-app @kind constants */
import type { StreamNotice } from '@rotp/stream-views';
import type { RouteOptions } from './stream.type';

const NO_SAVED_OPTIONS: RouteOptions = {};

const TOAST_STAY_MS = 0;

const NO_NOTICES: readonly StreamNotice[] = [];

const NO_IDS: readonly string[] = [];

const GROUP_BY_AREA = 'area';

const COLUMNS_VARIABLE = '--stream-columns';

const NO_PROMPTS: never[] = [];

const NO_WIDTHS = new Uint8Array(0);

const ITEM_NOTICE_KIND = 'item';

const MS_PER_SECOND = 1000;

const NOTICE_TICK_MS = 500;

const RETRY_MS = { first: 250, most: 2000 } as const;

const AWAY_AFTER_MS = 3000;

const TRANSPARENT = 'transparent';

const BACKGROUND_VARIABLE = '--stream-bg';

const NATIVE_ROWS_PER_LINE = 2;

const ALPHA_FULL = 0xff000000;

const BLUE_SHIFT = 16;

const GREEN_MASK = 0xff00;

const LOW_BYTE = 0xff;

export { ALPHA_FULL, BLUE_SHIFT, GREEN_MASK, LOW_BYTE, COLUMNS_VARIABLE, GROUP_BY_AREA, NO_IDS, NO_NOTICES, ITEM_NOTICE_KIND, MS_PER_SECOND, NOTICE_TICK_MS, NO_PROMPTS, NO_WIDTHS, NO_SAVED_OPTIONS, TOAST_STAY_MS, AWAY_AFTER_MS, BACKGROUND_VARIABLE, NATIVE_ROWS_PER_LINE, RETRY_MS, TRANSPARENT };
