/* @layer bridge-wasm @kind logic */
import type { ToldKind } from '@rotp/game-data';
import { isForeignItem } from '../archipelago/foreign-item';
import { itemKindOf } from '../world/tracker-tells';
import type { ItemKey } from '../world/item-ids';
import type { LocationKey } from '../world/location-key';
import type { Placement } from '../world/fill/placement.type';

const itemKindsOf = (placement: Placement): ReadonlyMap<LocationKey, ToldKind> => {
  const kindOf = itemKindOf(placement);
  const rows = Object.entries(placement.locations) as [LocationKey, ItemKey][];
  return new Map(rows.map(([location, item]) =>
    [location, isForeignItem(item) ? placement.foreignKinds?.[location] ?? 'other' : kindOf(item)]));
};

export { itemKindsOf };
