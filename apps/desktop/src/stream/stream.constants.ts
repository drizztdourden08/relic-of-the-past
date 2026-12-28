/* @layer renderer-app @kind constants */
import type { FunctionMapping } from '@rotp/features';
import type { StreamCard, StreamNotice, TrackerArea } from '@rotp/stream-views';
import type { RouteOptions } from './stream.type';

const NO_SAVED_OPTIONS: RouteOptions = {};

const TOAST_STAY_MS = 0;

const NO_NOTICES: readonly StreamNotice[] = [];

const NO_IDS: readonly string[] = [];

const NO_PICTURES: readonly (string | null)[] = [];

const LONGEST_HOLD_MS = 1000;

const CARD_LIMIT = 4;

const FIT_LIMITS = { most: 4, leastShare: 0.1, steps: 8 } as const;

const NOTICE_ROOM = { width: 280, row: 46 } as const;

const SONG_ROOM = { width: 300, height: 54 } as const;

const NO_AREAS: readonly TrackerArea[] = [];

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

export { ALPHA_FULL, BLUE_SHIFT, GREEN_MASK, LOW_BYTE, CARD_LIMIT, FIT_LIMITS, LONGEST_HOLD_MS, NOTICE_ROOM, NO_AREAS, NO_IDS, NO_NOTICES, NO_PICTURES, NO_CARDS, MS_PER_SECOND, NOTICE_TICK_MS, DO_NOTHING, NO_FUNCTIONS, PICTURE_CANVAS_ID, NO_SAVED_OPTIONS, TOAST_STAY_MS, AWAY_AFTER_MS, WAITING_FRAMES, BACKGROUND_VARIABLE, NATIVE_ROWS_PER_LINE, RETRY_MS, SONG_ROOM, TRANSPARENT };
