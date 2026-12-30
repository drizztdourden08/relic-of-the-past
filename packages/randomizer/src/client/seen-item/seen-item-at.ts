/* @layer bridge-wasm @kind logic */
import { isTrapItem, TRAP_ITEM_IDS } from '@rotp/game-data';
import type { Placement } from '../../world/fill/placement.type';
import type { ItemKey } from '../../world/item-ids';
import type { LocationKey } from '../../world/location-key';
import { LOOK_MIX, LOOK_SHIFT, PLACE_STEP } from './seen-item.constants';
import { trapPlaceOf } from './trap-place-of';

const seenItemAt = (location: LocationKey, { locations, traps }: Pick<Placement, 'locations' | 'traps'>): ItemKey | undefined => {
  const item = locations[location];
  if (item === undefined || traps === undefined || !isTrapItem(item)) return item;
  const kind = TRAP_ITEM_IDS.findIndex((id) => id === item);
  const mixed = Math.imul(trapPlaceOf(location) * PLACE_STEP + kind, LOOK_MIX);
  return traps.looks[mixed >>> LOOK_SHIFT] ?? item;
};

export { seenItemAt };
