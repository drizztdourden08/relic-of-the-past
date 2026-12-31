/* @layer renderer-components @kind logic */
import { LESS_MOTION_QUERY } from './useHdWater.constants';
import { STILL_STEP } from './useHdGround.constants';
import type { LitPace } from './useShadowCastingLoop.type';

const isGroundStill = ({ step }: LitPace): boolean => step >= STILL_STEP || window.matchMedia(LESS_MOTION_QUERY).matches;

export { isGroundStill };
