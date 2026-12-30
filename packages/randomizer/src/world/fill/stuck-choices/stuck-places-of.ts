/* @layer shared-game @kind logic */
import { createAssumedState } from '@drizztdourden08/brock-randomizer/world';
import { prizePlanOf } from '../../dungeon-prizes';
import { fillOptionsFromSnapshot } from '../fill-options-from-snapshot';
import { buildFillWorld } from '../fill-world';
import type { LocationKey } from '../../location-key';
import type { GenerateRequest } from '../fill.type';

const stuckPlacesOf = ({ seed, snapshot, deliverable = {} }: GenerateRequest): readonly LocationKey[] => {
  const { fixed, groups } = prizePlanOf(snapshot.values);
  if (fixed.size === 0) return [];
  const { world, pool, accessibility } = buildFillWorld(fillOptionsFromSnapshot(snapshot, deliverable, {}, seed));
  for (const [slot, prize] of fixed) world.placedItems.set(slot, prize);
  const { state, collectedLocations } = createAssumedState(world, [
    ...pool.pool, ...[...pool.dungeonItems.values()].flat(), ...groups.flatMap(({ items }) => items),
  ]);
  if (accessibility === 'minimal' && world.isBeaten(state)) return [];
  return [...world.placedItems.keys()].filter((location) => !collectedLocations.has(location));
};

export { stuckPlacesOf };
