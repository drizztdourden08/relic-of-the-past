/* @layer renderer-app @kind constants */
import type { WalkStop } from './hand-play.type';

const ENDING_STOPS: readonly WalkStop[] = ['screen-changed', 'dialogue', 'menu', 'not-in-play', 'time-limit', 'core-stopped'];

export { ENDING_STOPS };
