/* @layer renderer-components @kind logic */
import { armLightScene, isGlowingSword, lightSwitches, readCoreColors, readSword } from '@rotp/game-core';
import type { SwordFrame } from '@rotp/game-core';
import { SWORD_USER } from './useShadowCastingLoop.constants';
import type { SwordWatch } from './useShadowCastingLoop.type';

const createSwordWatch = (): SwordWatch => {
  let isArmed = false;
  const arm = (isOn: boolean): void => {
    if (isArmed !== isOn) armLightScene(SWORD_USER, isOn ? 'recordAllWithEntries' : 'off');
    isArmed = isOn;
  };
  return {
    rest: () => arm(false),
    now: (): SwordFrame | null => {
      const wish = lightSwitches.swordGlow ? readSword() : null, isGlowing = wish !== null && isGlowingSword(wish.level);
      arm(isGlowing);
      return isGlowing ? { wish, colors: readCoreColors() } : null;
    },
  };
};

export { createSwordWatch };
