/* @layer renderer-components @kind data */
import type { WaterEffects } from '@rotp/game-core';

const STEP_EFFECTS: readonly WaterEffects[] = ['all', 'mirrors', 'plain', 'plain'];
const LESS_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const STILL_TIME = 0;
const FIRST_LINE = 1;

export { FIRST_LINE, LESS_MOTION_QUERY, STEP_EFFECTS, STILL_TIME };
