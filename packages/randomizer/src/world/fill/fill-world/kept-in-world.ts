/* @layer shared-game @kind logic */
import { PRIZE_LOCATIONS } from '../../scope-tables';
import type { ItemKey } from '../../item-ids';
import type { LocationKey } from '../../location-key';

const keptInWorld = (kept: ReadonlySet<LocationKey>, locked: ReadonlyMap<LocationKey, ItemKey>): ReadonlySet<LocationKey> =>
  new Set([...kept].filter((location) => locked.has(location) || PRIZE_LOCATIONS.has(location)));

export { keptInWorld };
