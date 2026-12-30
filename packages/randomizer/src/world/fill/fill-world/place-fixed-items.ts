/* @layer shared-game @kind logic */
import { UNCLE_LOCATION } from '../../pool/standard-escape';
import { placeStartGear } from '../../start-of-game';
import type { ItemKey } from '../../item-ids';
import type { LocationKey } from '../../location-key';
import type { World } from '../../world.type';

const placeFixedItems = (world: World, lockedVanilla: ReadonlyMap<LocationKey, ItemKey>, uncleWeapon: ItemKey | undefined): void => {
  for (const [location, item] of lockedVanilla) world.placedItems.set(location, item);
  placeStartGear(world);
  if (uncleWeapon !== undefined) world.placedItems.set(UNCLE_LOCATION, uncleWeapon);
};

export { placeFixedItems };
