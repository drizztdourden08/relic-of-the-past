/* @layer shared-game @kind logic */
import { KEY_DROP_LOCATIONS } from './scope-tables.constants';
import type { LocationKey } from '../location-key.type';

const lockedDropsOf = (keyDropShuffle: boolean, kept: ReadonlySet<LocationKey>): ReadonlySet<LocationKey> =>
  new Set([...KEY_DROP_LOCATIONS.keys()].filter((location) => !keyDropShuffle || kept.has(location)));

export { lockedDropsOf };
