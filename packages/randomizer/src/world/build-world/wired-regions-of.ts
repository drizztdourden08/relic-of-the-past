/* @layer shared-game @kind logic */
import { KAKARIKO_PAINTING } from '../kakariko-painting.constants';
import { shopLocationsByRegion } from '../shops/shop-slots';
import { movedPassagesOf } from '../entrances';
import { markWorldZones } from '../world-zones';
import { worldEventsOf } from '../events/world-events';
import { regionRecords } from '../world-from-records';
import { palaceKeepsLocation, palacePassagesOf } from '../four-sword-palace';
import { flyingPassagesOf } from '../flying';
import { gbaPassagesOf, riddleSlotsOfRegion } from '../gba';
import { minigameKeepsLocation, minigameSlotsOfRegion } from '../minigames/world-part';
import { gateEventsOfRegion } from '../gate-events';
import { goalEventsOfRegion } from '../goal';
import { trickPassagesOf } from '../tricks/trick-passages-of';
import { startSpotsOfRegion } from '../start-of-game';
import { PASSAGES_BY_SOURCE } from './build-world.constants';
import { buildLocation } from './build-location';
import { buildShopLocation } from './build-shop-location';
import { regionLocationKeys } from './region-location-keys';
import type { RegionId } from '@rotp/game-data';
import type { LocationKey } from '../location-key.type';
import type { Exit, Region } from '../region.type';
import type { WorldOptions } from '../world.type';

const wiredRegionsOf = (options: WorldOptions): Map<RegionId, Region> => {
  const { keyDropShuffle, shops, pondLocations } = options;
  const pondPresent = new Set(pondLocations);
  const shopLocations = shops === undefined
    ? new Map<RegionId, readonly LocationKey[]>()
    : shopLocationsByRegion(shops);
  const moved = movedPassagesOf(options.entrances);
  const regions = new Map<RegionId, Region>();
  for (const record of regionRecords()) {
    const locations = regionLocationKeys(record.id)
      .map((key) => buildLocation(key, record.id))
      .filter((location) => (keyDropShuffle || !location.kdsOnly)
        && (!location.pondSlot || pondPresent.has(location.key))
        && (location.key !== KAKARIKO_PAINTING || options.kakarikoPainting === true)
        && palaceKeepsLocation(options, location.key)
        && minigameKeepsLocation(options.minigames, location.key));
    const slots = [
      ...minigameSlotsOfRegion(options.minigames, record.id), ...riddleSlotsOfRegion(options.gba, record.id),
      ...startSpotsOfRegion(options.startGear, record.id),
    ];
    for (const key of [...shopLocations.get(record.id) ?? [], ...slots]) {
      locations.push(buildShopLocation(key, record.id));
    }
    const exits: Exit[] = [
      ...(PASSAGES_BY_SOURCE.get(record.id) ?? []),
      ...palacePassagesOf(options, record.id),
      ...trickPassagesOf(options.tricks, record.id),
      ...flyingPassagesOf(options, record.id),
      ...gbaPassagesOf(options.gba, record.id),
    ].map((row) => ({ name: row.exit, source: record.id, target: moved.get(row.exit) ?? row.to }));
    regions.set(record.id, {
      id: record.id,
      name: record.name,
      type: record.type,
      locations,
      events: [...worldEventsOf(record.id, options), ...goalEventsOfRegion(options.goal, record.id), ...gateEventsOfRegion(options.storyGates, record.id)],
      exits,
      entrances: [],
      isLightWorld: false,
      isDarkWorld: false,
    });
  }
  for (const region of regions.values()) {
    for (const exit of region.exits) {
      const target = regions.get(exit.target);
      if (target === undefined) throw new Error(`passage names unknown region: ${exit.name} -> ${exit.target}`);
      target.entrances.push(exit);
    }
  }
  markWorldZones(regions);
  return regions;
};

export { wiredRegionsOf };
