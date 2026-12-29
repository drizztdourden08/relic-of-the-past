/* @layer shared-game @kind logic */
import { AP_LOCATION_IDS, AP_LOCATION_NAMES } from '../../archipelago/ap-ids.constants';
import type { LocationKey } from '../../world/location-key';
import { GAMES_WITH_RECORDED_NAMES } from './foreign-name.constants';

const keyOfName: ReadonlyMap<string, LocationKey> = new Map(
  Object.entries(AP_LOCATION_IDS).map(([key, id]) => [AP_LOCATION_NAMES[id] ?? key, key as LocationKey]),
);

const knownPlaceOf = (place: string, game: string | undefined): LocationKey | undefined =>
  (GAMES_WITH_RECORDED_NAMES.has(game ?? '') ? keyOfName.get(place) : undefined);

export { knownPlaceOf };
