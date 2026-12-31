/* @layer renderer-lib @kind logic */
import type { WaterParts } from '@rotp/game-core';
import { partIsOn } from './part-is-on';

const waterPartsNow = (): WaterParts => ({
  open: partIsOn('waterOpen'), falls: partIsOn('waterFalls'), pools: partIsOn('waterPools'), wake: partIsOn('waterWake'), splashes: partIsOn('waterSplashes'),
});

export { waterPartsNow };
