/* @layer bridge-wasm @kind constants */
import {
  KEY_DROP_LOCATIONS, NPC_SCOPE_LOCATIONS, WORLD_ITEM_SCOPE_LOCATIONS,
} from '../../world/scope-tables';
import type { ItemKey } from '../../world/item-ids';
import type { LocationKey } from '../../world/location-key';
import type { Placement } from '../../world/fill/placement.type';

const SCOPED_LOCATIONS: readonly (readonly [LocationKey, ItemKey])[] = [
  ...NPC_SCOPE_LOCATIONS, ...WORLD_ITEM_SCOPE_LOCATIONS, ...KEY_DROP_LOCATIONS,
];

const OFF_CHECKS_BY_PLACEMENT = new WeakMap<Placement, ReadonlySet<LocationKey>>();

export { OFF_CHECKS_BY_PLACEMENT, SCOPED_LOCATIONS };
