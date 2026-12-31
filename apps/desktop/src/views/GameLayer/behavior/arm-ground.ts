/* @layer renderer-components @kind logic */
import { armLightScene } from '@rotp/game-core';
import { isGroundStill } from './is-ground-still';
import { GROUND_USER } from './useHdGround.constants';
import type { LitPace } from './useShadowCastingLoop.type';

const armGround = (isAsked: boolean, pace: LitPace, isLeftAlone: boolean): boolean | null => {
  const isStill = isGroundStill(pace), record = isStill || isLeftAlone ? 'recordWithEntries' : 'recordBlades';
  armLightScene(GROUND_USER, isAsked ? record : 'off');
  return isAsked ? isStill : null;
};

export { armGround };
