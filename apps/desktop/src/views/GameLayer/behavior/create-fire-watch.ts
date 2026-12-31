/* @layer renderer-components @kind logic */
import { armLightScene, lightSwitches } from '@rotp/game-core';
import type { LitWhere } from '@rotp/game-core';
import { FIRE_USER } from './useShadowCastingLoop.constants';
import type { FireWatch } from './useShadowCastingLoop.type';

const createFireWatch = (): FireWatch => {
  let isArmed = false;
  const arm = (isOn: boolean): void => {
    if (isArmed !== isOn) armLightScene(FIRE_USER, isOn ? 'ownFire' : 'off');
    isArmed = isOn;
  };
  return { rest: () => arm(false), after: (where: LitWhere) => arm(lightSwitches.realFire && where !== 'none') };
};

export { createFireWatch };
