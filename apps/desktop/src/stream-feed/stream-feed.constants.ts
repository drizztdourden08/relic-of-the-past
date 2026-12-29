/* @layer renderer-lib @kind constants */
import { DEFAULT_PROGRESS } from '@rotp/game-data';
import type { RunKind } from '@rotp/game-data';
import type { Demand, LookFiles, SessionKind, SliceKind } from '@rotp/stream-views';
import type { NoticeKind } from '@drizztdourden08/brock-randomizer/archipelago';

const SLICE_KINDS: readonly SliceKind[] = [
  'picture', 'viewport', 'overlays', 'hud', 'dialog', 'notices', 'timer', 'run', 'seed', 'tracker', 'input', 'mapping', 'music', 'session',
  'look', 'menus', 'navigation',
];

const WIDGETS_OF_SLICE: Readonly<Partial<Record<SliceKind, readonly string[]>>> = {
  timer: ['timer'], tracker: ['checks', 'inventory'], input: ['controls'], mapping: ['controls'], music: ['music'],
};

const AREA_GROUPING = 'area';

const CLOCK_SLACK_MS = 60;

const SEED_MASK = '******';

const NO_FRAMES = { frames: false, bare: false };

const NO_DEMAND: Demand = { kinds: [], ...NO_FRAMES, sound: false };

const SLOW_BEATS = 30;

const GAME_CANVAS_ID = 'canvas';

const MANUAL_PAUSE = 'Manual pause';

const SHOWN_MS = 30000;

const CHECK_NOTICE_KIND = 'check';

const ITEM_NOTICE_KINDS: ReadonlySet<NoticeKind> = new Set<NoticeKind>(['itemReceived', 'ownCheck']);

const KEPT_ROWS = 20;

const LOCATION_SHOWN_MS = 4000;

const NO_LOOK_FILES: LookFiles = { hero: null, progress: DEFAULT_PROGRESS, pauseNames: null, glyphPacks: [], glyphPictures: {}, layouts: {} };

const PNG_TYPE = 'image/png';

const KIND_OF_RUN: Readonly<Record<RunKind, SessionKind>> = { normal: 'none', seed: 'local', online: 'online' };

const HIDDEN_NOTICE_KINDS: ReadonlySet<NoticeKind> = new Set<NoticeKind>(['hintOwn', 'hintOther']);

export {
  AREA_GROUPING, CHECK_NOTICE_KIND, CLOCK_SLACK_MS, GAME_CANVAS_ID, HIDDEN_NOTICE_KINDS, ITEM_NOTICE_KINDS, KEPT_ROWS, KIND_OF_RUN,
  LOCATION_SHOWN_MS, MANUAL_PAUSE, NO_DEMAND, NO_FRAMES, NO_LOOK_FILES, PNG_TYPE, SEED_MASK, SHOWN_MS, SLICE_KINDS, SLOW_BEATS, WIDGETS_OF_SLICE,
};
