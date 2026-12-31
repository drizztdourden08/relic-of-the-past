/* @layer renderer-components @kind logic */
import { armLightScene } from '@rotp/game-core';
import type { GroundWish } from '@rotp/game-core';
import { isGroundStill } from './is-ground-still';
import { GROUND_USER } from './useHdGround.constants';
import type { LitPace } from './useShadowCastingLoop.type';

const armGround = (wish: GroundWish | null, pace: LitPace, isLeftAlone: boolean): boolean | null => {
  const isStill = !wish?.isMoving || isGroundStill(pace), record = isStill || isLeftAlone ? 'recordWithEntries' : 'recordBlades';
  armLightScene(GROUND_USER, wish ? record : 'off');
  return wish ? isStill : null;
};

export { armGround };
