/* @layer renderer-components @kind logic */
import { lightSwitches } from '@rotp/game-core';
import type { LitRecord } from './useShadowCastingLoop.type';

const litRecord = (): LitRecord => {
  const { figureShadows, sunShadows } = lightSwitches;
  if (figureShadows) return sunShadows ? 'recordAllWithoutOvals' : 'recordAllWithPainted';
  return sunShadows ? 'recordAllKeepingOvals' : 'recordAll';
};

export { litRecord };
