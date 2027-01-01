/* @layer shared-game @kind logic */
import { buildWorld } from '../../build-world';
import { NO_LOCATIONS, lockedDropsOf } from '../../scope-tables';
import { registerRules } from '../../rules/register';
import { capacityPoolCountsOf } from '../../capacity/family-plan';
import { pondPrizeLocations, presentPondSlots } from '../../pond/pond-spots';
import { pondVanillaSlotsOf } from '../../pond/pond-vanilla-slots';
import { startDungeonItemsOf } from '../../dungeon-keys';
import { checkSpotCount } from './check-spot-count';
import { resolveFillDefaults } from './defaults/resolve-fill-defaults';
import { dungeonOwnershipOf } from './dungeon-ownership-of';
import { lockedCapacityOf } from './locked-capacity-of';
import { lockedScopeLocationsOf } from './locked-scope-locations-of';
import { keptInWorld } from './kept-in-world';
import { lockedVanillaOf } from './locked-vanilla-of';
import { placeFixedItems } from './place-fixed-items';
import { poolOfWorld } from './pool-of-world';
import { pruneAlwaysAllow } from './prune-always-allow';
import type { World } from '../../world.type';
import type { FillWorld, FillWorldOptions } from '../fill-world.type';

const buildFillWorld = (options: FillWorldOptions): FillWorld => {
  const {
    keyDropShuffle, deliverableNpcLocations, deliverableWorldLocations, deliverableCapacityLocations, medallions,
    pondDemands, unlitEscapeExempt, fourSwordPalace, tricks, bossSpots, sellers, universalKeys, enemyNumbers, elsewhere, flying, gba, goal, goalPieces,
    oneHit, traps, minigames, bossArenas, openStart, startGear, entrances, actTokens, pricesAskHeld, bushes, keptLocations = NO_LOCATIONS,
  } = options;
  const {
    includeNpcChecks, includeWorldItems, capacity, capacityProgressive, capacityBonus,
    shops, shopPrices, ponds, pondSlotsFollowMode, darkRooms, storyGates,
    progressiveTiers, progressiveModes, itemPower, retroBow, dungeonItems, dungeonKeys, accessibility, difficulty,
  } = resolveFillDefaults(options);
  const pondSlotLocations = presentPondSlots(ponds, capacity, deliverableCapacityLocations);
  const pondLocations = pondPrizeLocations(ponds, capacity, deliverableCapacityLocations);
  const pondSlots = pondVanillaSlotsOf(ponds, deliverableCapacityLocations, pondSlotsFollowMode);
  const lockedScope = lockedScopeLocationsOf({
    includeNpcChecks, includeWorldItems, keptLocations, capacity, deliverableNpcLocations, deliverableWorldLocations, pondSlots, minigames,
  });
  const lockedDrops = lockedDropsOf(keyDropShuffle, keptLocations);
  const startItems = startDungeonItemsOf({ given: options.startItems, lockedDrops, lockedScope, dungeonItems, dungeonKeys, fourSwordPalace });
  const world = buildWorld({
    kakarikoPainting: options.kakarikoPainting === true,
    keyDropShuffle: true, capacity, medallions, shops, shopPrices, ponds, darkRooms, unlitEscapeExempt,
    storyGates, fourSwordPalace, tricks, bossSpots, sellers, universalKeys, enemyNumbers, elsewhere, flying, gba, goal, goalPieces,
    oneHit, traps, minigames, bossArenas, dungeonKeys, startItems, openStart, startGear, entrances, pricesAskHeld, bushes,
    ...(actTokens === undefined ? {} : { actTokens }),
    progressiveTiers, progressiveModes, itemPower, retroBow, dungeonItems, accessibility,
    ...(pondDemands === undefined ? {} : { pondDemands }),
    pondLocations: pondSlotLocations,
    pondPrizeLocations: pondLocations,
    ...(pondSlots.pairAsPrizes.length === 0 ? {} : { pondPairAsPrizes: pondSlots.pairAsPrizes }),
    ...(pondSlots.locked.size === 0 ? {} : { lockedPondGrants: pondSlots.locked }),
  });
  registerRules(world);
  pruneAlwaysAllow(world, accessibility);
  const lockedCapacity = lockedCapacityOf(ponds, capacity, deliverableCapacityLocations);
  const poolView: World = {
    ...world,
    options: {
      ...world.options, keyDropShuffle, lockedDrops, includeNpcChecks, includeWorldItems, capacity, capacityProgressive,
      shops, ponds, progressiveTiers, progressiveModes, itemPower, retroBow,
      dungeonItems, accessibility, difficulty,
    },
  };
  const pool = poolOfWorld(poolView, { scope: lockedScope, capacity: lockedCapacity }, options);
  const lockedVanilla = lockedVanillaOf({
    world, lockedDrops, lockedScope, lockedPondGrants: pondSlots.locked, lockedCapacity, bossSpots,
  });
  placeFixedItems(world, lockedVanilla, pool.uncleWeapon);
  const { locationDungeon, itemDungeon } = dungeonOwnershipOf(world);
  return {
    world, keyDropShuffle, includeNpcChecks, includeWorldItems, capacity, capacityProgressive, capacityBonus,
    shops, shopPrices, ponds, pondSlotsFollowMode, pondLocations, darkRooms, storyGates,
    progressiveTiers, progressiveModes, itemPower, retroBow, dungeonItems, accessibility, difficulty,
    capacityCounts: capacityPoolCountsOf(
      capacity, checkSpotCount(capacity, pondLocations, lockedCapacity, lockedScope)),
    pool, lockedVanilla, lockedDrops, keptLocations: keptInWorld(keptLocations, lockedVanilla), locationDungeon, itemDungeon,
  };
};

export { buildFillWorld };
