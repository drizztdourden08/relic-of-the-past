/* @layer renderer-lib @kind constants */
import type { Demand, SliceKind } from '@rotp/stream-views';
import type { NoticeKind } from '@drizztdourden08/brock-randomizer/archipelago';

const SLICE_KINDS: readonly SliceKind[] = [
  'picture', 'viewport', 'overlays', 'hud', 'dialog', 'notices', 'timer', 'tracker', 'input', 'music', 'session',
  'look', 'menus', 'navigation',
];

const NO_FRAMES = { frames: false, bare: false };

const NO_DEMAND: Demand = { kinds: [], ...NO_FRAMES, sound: false };

const SLOW_BEATS = 30;

const GAME_CANVAS_ID = 'canvas';

const MANUAL_PAUSE = 'Manual pause';

const SHOWN_MS = 5000;

const LOCATION_SHOWN_MS = 4000;

const TOAST_MAX_VISIBLE = 4;

const TOAST_MAX_BURST = 6;

const TOAST_LOAD_QUIET_MS = 2000;

const HIDDEN_NOTICE_KINDS: ReadonlySet<NoticeKind> = new Set<NoticeKind>(['hintOwn', 'hintOther']);

export {
  GAME_CANVAS_ID, HIDDEN_NOTICE_KINDS, LOCATION_SHOWN_MS, MANUAL_PAUSE, NO_DEMAND, NO_FRAMES, SHOWN_MS,
  SLICE_KINDS, SLOW_BEATS, TOAST_LOAD_QUIET_MS, TOAST_MAX_BURST, TOAST_MAX_VISIBLE,
};
