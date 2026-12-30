/* @layer shared-game @kind logic */
import { NPC_SCOPE_LOCATIONS, WORLD_ITEM_SCOPE_LOCATIONS } from '../scope-tables';
import { presentCapacitySpots } from '../capacity/capacity-spots';
import { isStartSpot } from '../start-of-game';
import type { LocationKey } from '../location-key';
import type { PlacementStats } from './placement.type';
import type { PlacementStatsInput } from './fill.type';

const countIn = (keys: Iterable<LocationKey>, deliverable: ReadonlySet<LocationKey>): number =>
  [...keys].filter((key) => deliverable.has(key)).length;

const placementStatsOf = (input: PlacementStatsInput): PlacementStats => {
  const { fillWorld, attempts, shufflePrizes, deliverable, sphereCount } = input;
  const {
    world, keyDropShuffle, includeNpcChecks, includeWorldItems, capacity, capacityProgressive, capacityBonus,
    capacityCounts, shops, ponds, pondSlotsFollowMode, pondLocations, darkRooms, storyGates, progressiveTiers,
    progressiveModes, itemPower, retroBow, dungeonItems, accessibility, keptLocations,
  } = fillWorld;
  const fairySpots = presentCapacitySpots(capacity);
  return {
    attempts,
    keyDropShuffle,
    includeNpcChecks,
    includeWorldItems,
    shufflePrizes,
    ...(keptLocations.size === 0 ? {} : { keptLocations: [...keptLocations] }),
    capacity,
    capacityProgressive,
    capacityBonus,
    capacityCounts,
    npcDeliverableCount: includeNpcChecks ? countIn(NPC_SCOPE_LOCATIONS.keys(), deliverable.npc) : 0,
    worldDeliverableCount: includeWorldItems ? countIn(WORLD_ITEM_SCOPE_LOCATIONS.keys(), deliverable.world) : 0,
    capacityDeliverableCount: countIn(fairySpots, deliverable.capacity),
    ponds,
    darkRooms,
    storyGates,
    pondPrizeCount: pondLocations.length,
    pondSlotsFollowMode,
    progressiveTiers,
    progressiveModes,
    retroBow,
    itemPower,
    dungeonItems,
    accessibility,
    shops,
    locationCount: [...world.locationsByKey.keys()].filter((key) => !isStartSpot(key)).length,
    sphereCount,
  };
};

export { placementStatsOf };
