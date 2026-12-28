/* @layer renderer-app @kind constants */
import type { FunctionMapping } from '@rotp/features';
import type { StreamCard, StreamNotice } from '@rotp/stream-views';
import type { RouteOptions } from './stream.type';

const NO_SAVED_OPTIONS: RouteOptions = {};

const TOAST_STAY_MS = 0;

const NO_NOTICES: readonly StreamNotice[] = [];

const NO_IDS: readonly string[] = [];

const NO_PICTURES: readonly (string | null)[] = [];

const GROUP_BY_AREA = 'area';

const COLUMNS_VARIABLE = '--stream-columns';

const PICTURE_CANVAS_ID = 'canvas';

const NO_FUNCTIONS: FunctionMapping[] = [];

const DO_NOTHING = (): void => undefined;

const NO_CARDS: readonly StreamCard[] = [];

const MS_PER_SECOND = 1000;

const NOTICE_TICK_MS = 500;

const RETRY_MS = { first: 250, most: 2000 } as const;

const AWAY_AFTER_MS = 3000;

const WAITING_FRAMES = 2;

const TRANSPARENT = 'transparent';

const BACKGROUND_VARIABLE = '--stream-bg';

const NATIVE_ROWS_PER_LINE = 2;

const ALPHA_FULL = 0xff000000;

const BLUE_SHIFT = 16;

const GREEN_MASK = 0xff00;

const LOW_BYTE = 0xff;

export { ALPHA_FULL, BLUE_SHIFT, GREEN_MASK, LOW_BYTE, COLUMNS_VARIABLE, GROUP_BY_AREA, NO_IDS, NO_NOTICES, NO_PICTURES, NO_CARDS, MS_PER_SECOND, NOTICE_TICK_MS, DO_NOTHING, NO_FUNCTIONS, PICTURE_CANVAS_ID, NO_SAVED_OPTIONS, TOAST_STAY_MS, AWAY_AFTER_MS, WAITING_FRAMES, BACKGROUND_VARIABLE, NATIVE_ROWS_PER_LINE, RETRY_MS, TRANSPARENT };
