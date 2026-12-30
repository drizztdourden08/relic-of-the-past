/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { SwipeWord } from '@app/stores/picture-swipe-store';
import type { SwipeRun } from './PictureSwipe.type';

const LONGEST_STEP_SECONDS = 0.05;
const PREPARE_AFTER_MS = 1500;
const HALF_WAY: SwipeRun = { to: 'original', share: 0.5, frames: 0 };
const FRAMES_TO_WAKE = 6;
const FRAMES_TO_REST = 6;
const RIBBON_REACH_PX = 20;
const RIBBON_TAIL = 24;
const LEAN = Math.tan((12 * Math.PI) / 180);
const WHOLE_LINE = 1e4;
const FULL_LIGHT = 1;
const DIM_LIGHT = 0.5;
const WORDS: Readonly<Record<SwipeWord['says'], MessageKey>> = {
  improved: 'views-game-layer:swipe.improved',
  original: 'views-game-layer:swipe.original',
  'nothing-on': 'views-game-layer:swipe.nothing-on',
};

export {
  DIM_LIGHT, FRAMES_TO_REST, FRAMES_TO_WAKE, FULL_LIGHT, HALF_WAY, LEAN, LONGEST_STEP_SECONDS, PREPARE_AFTER_MS, RIBBON_REACH_PX, RIBBON_TAIL, WHOLE_LINE, WORDS,
};
