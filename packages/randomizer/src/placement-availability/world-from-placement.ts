/* @layer shared-game @kind logic */
import { buildFillWorld } from '../world/fill/fill-world';
import { PLAIN_DUNGEON_KEYS } from '../world/dungeon-keys';
import { minigameWorldOf } from '../world/minigames/world-part';
import { placementPondSpots } from './placement-pond-spots';
import type { World } from '../world/world.type';
import type { ActToken } from '../world/events/event-gate.type';
import type { LocationKey } from '../world/location-key';
import type { Placement } from '../world/fill/placement.type';

const worldFromPlacement = (
  placement: Placement,
  darkRoomsNeedLight: boolean,
  actTokens: ReadonlySet<ActToken> | undefined,
): World => {
  const { stats } = placement;
  const darkRooms = darkRoomsNeedLight ? stats.darkRooms
    : { ...stats.darkRooms, requireLight: false };
  const { world } = buildFillWorld({
    isFinished: true,
    pricesAskHeld: true,
    keyDropShuffle: stats.keyDropShuffle,
    includeNpcChecks: stats.includeNpcChecks,
    includeWorldItems: stats.includeWorldItems,
    keptLocations: new Set(stats.keptLocations),
    capacity: stats.capacity,
    capacityProgressive: stats.capacityProgressive,
    capacityBonus: stats.capacityBonus,
    shops: stats.shops,
    shopPrices: placement.shopPrices,
    ponds: stats.ponds,
    pondSlotsFollowMode: stats.pondSlotsFollowMode,
    pondDemands: placement.pondDemands,
    darkRooms,
    storyGates: stats.storyGates,
    ...(actTokens === undefined ? {} : { actTokens }),
    progressiveTiers: stats.progressiveTiers,
    progressiveModes: stats.progressiveModes,
    retroBow: stats.retroBow,
    itemPower: stats.itemPower,
    dungeonItems: stats.dungeonItems,
    accessibility: stats.accessibility,
    fourSwordPalace: placement.fourSwordPalace === true,
    minigames: minigameWorldOf(placement.seed, placement.minigames),
    startItems: placement.startItems ?? [],
    openStart: placement.openStart === true,
    ...(placement.startGear === undefined ? {} : { startGear: placement.startGear }),
    medallions: placement.medallions,
    entrances: placement.entrances,
    bushes: placement.bushes,
    tricks: placement.tricks,
    ...(placement.sellers === undefined ? {} : { sellers: placement.sellers }),
    universalKeys: placement.universalKeys,
    dungeonKeys: { ...PLAIN_DUNGEON_KEYS, bigSkeleton: placement.bigSkeleton === true },
    goal: placement.goal,
    enemyNumbers: placement.enemyNumbers,
    flying: placement.flying,
    gba: placement.gba,
    oneHit: placement.oneHit,
    bossArenas: placement.bossArenas,
    deliverableCapacityLocations: placementPondSpots(placement),
  });
  for (const [location, item] of Object.entries(placement.locations)) {
    world.placedItems.set(location as LocationKey, item);
  }
  return world;
};

export { worldFromPlacement };
