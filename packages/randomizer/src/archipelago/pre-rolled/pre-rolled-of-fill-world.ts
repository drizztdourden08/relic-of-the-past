/* @layer shared-game @kind logic */
import { prizePlanOf } from '../../world/dungeon-prizes';
import { worldModelOf } from '../export/world-model';
import type { FillWorld } from '../../world/fill/fill-world.type';
import type { RandomizerOptionsSnapshot } from '../../world/options.type';
import type { PreRolled } from './pre-rolled.type';

const preRolledOfFillWorld = (fillWorld: FillWorld, snapshot: RandomizerOptionsSnapshot): PreRolled => ({
  pondDemands: fillWorld.world.options.pondDemands ?? {},
  shopPrices: fillWorld.shopPrices,
  capacity: fillWorld.capacity,
  world: worldModelOf({
    fillWorld, options: { ...snapshot.values }, prizes: prizePlanOf(snapshot.values),
  }),
});

export { preRolledOfFillWorld };
