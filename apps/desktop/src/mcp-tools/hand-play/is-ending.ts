/* @layer renderer-app @kind logic */
import { ENDING_STOPS } from './collect-drops.constants';
import type { EndingStop, WalkStop } from './hand-play.type';

const isEnding = (stop: WalkStop): stop is EndingStop => ENDING_STOPS.includes(stop);

export { isEnding };
