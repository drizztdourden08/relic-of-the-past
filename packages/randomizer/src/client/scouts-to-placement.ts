/* @layer bridge-wasm @kind logic */
import { FOREIGN_ITEM_KEY } from '../archipelago/foreign-item';
import { buildFillWorld } from '../world/fill/fill-world';
import { fillOptionsFromSnapshot, shufflePrizesFromSnapshot } from '../world/fill/fill-options-from-snapshot';
import { pondDemandsOfSnapshot } from '../world/fill/pond-demands-of-snapshot';
import { ownItemsOf } from '../world/fill/own-items-of';
import { isStartSpot } from '../world/start-of-game';
import { startItemsOf } from '../world/fill/start-items-of';
import { placementStatsOf } from '../world/fill/placement-stats';
import { sweepPlacementSpheres } from '../world/fill/verify-placement';
import { seedTwistsOf } from '../world/seed-twists';
import { kindOfFlags } from './kind-of-flags';
import { onlineHintsOf } from './online-hints-of';
import {
  probeDeliverableNpcLocations, probeDeliverablePondLocations, probeDeliverableWorldLocations,
} from './npc-capability';
import {
  medallionsOfSlot, preRolledDeliverable, preRolledPondDemands, preRolledShopPrices, snapshotOfSlot,
} from './slot-data-values';
import type { DeliverableSets } from '../world/fill/fill-options-from-snapshot';
import type { ItemKey } from '../world/item-ids';
import type { LocationKey } from '../world/location-key';
import type { Placement } from '../world/fill/placement.type';
import type { RotpSlotData } from '../archipelago/slot-data.type';
import type { ApNetworkItem } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ScoutsToPlacementInput } from './scouts-to-placement.type';

const probedDeliverable = (): Required<DeliverableSets> => ({
  npc: probeDeliverableNpcLocations(),
  capacity: probeDeliverablePondLocations(),
  world: probeDeliverableWorldLocations(),
});

const withDefaults = (
  deliverable: DeliverableSets | undefined, slotData: RotpSlotData,
): Required<DeliverableSets> => {
  const probed = preRolledDeliverable(slotData) ?? probedDeliverable();
  return {
    npc: deliverable?.npc ?? probed.npc,
    capacity: deliverable?.capacity ?? probed.capacity,
    world: deliverable?.world ?? probed.world,
  };
};

const itemOfScout = (input: ScoutsToPlacementInput, scout: ApNetworkItem): ItemKey =>
  (scout.player === input.slot ? input.idToItemKey(scout.item) : undefined) ?? FOREIGN_ITEM_KEY;

const foreignKindsOf = ({ scouts, slot, idToLocationKey }: ScoutsToPlacementInput): Pick<Placement, 'foreignKinds'> => {
  const rows = scouts.flatMap(({ location, player, flags }) => {
    const key = player === slot ? undefined : idToLocationKey(location);
    return key === undefined ? [] : [[key, kindOfFlags(flags)] as const];
  });
  return rows.length === 0 ? {} : { foreignKinds: Object.fromEntries(rows) };
};

const scoutsToPlacement = (input: ScoutsToPlacementInput): Placement => {
  const { scouts, slotData, idToLocationKey, fallbackSeed = '' } = input;
  const snapshot = snapshotOfSlot(slotData);
  const seed = slotData.seed ?? fallbackSeed;
  const deliverable = withDefaults(input.deliverable, slotData);
  const pondDemands = preRolledPondDemands(slotData) ?? pondDemandsOfSnapshot(snapshot, seed, deliverable);
  const shopPrices = preRolledShopPrices(slotData) ?? {};
  const fillWorld = buildFillWorld({
    ...fillOptionsFromSnapshot(snapshot, deliverable, {}, seed),
    medallions: medallionsOfSlot(slotData),
    shopPrices,
    pondDemands,
  });
  const { world } = fillWorld;
  for (const scout of scouts) {
    const location = idToLocationKey(scout.location);
    if (location !== undefined && world.locationsByKey.has(location)) {
      world.placedItems.set(location, itemOfScout(input, scout));
    }
  }
  const locations: Partial<Record<LocationKey, ItemKey>> = {};
  for (const key of [...world.locationsByKey.keys()].filter((spot) => !isStartSpot(spot))) {
    const item = world.placedItems.get(key);
    if (item !== undefined) locations[key] = item;
  }
  const sweep = sweepPlacementSpheres(world);
  const placed = locations as Record<LocationKey, ItemKey>;
  return {
    seed,
    medallions: world.options.medallions,
    locations: placed,
    ...foreignKindsOf(input),
    ownItems: ownItemsOf(fillWorld),
    ...startItemsOf(fillWorld, 'server'),
    shopPrices,
    pondDemands,
    ...seedTwistsOf(seed, snapshot.values),
    ...onlineHintsOf(slotData, placed),
    spheres: sweep.spheres,
    stats: placementStatsOf({
      fillWorld, attempts: 1, shufflePrizes: shufflePrizesFromSnapshot(snapshot), deliverable,
      sphereCount: sweep.spheres.length,
    }),
  };
};

export { scoutsToPlacement };
