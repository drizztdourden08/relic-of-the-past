/* @layer shared-game @kind logic */
import { keptChecksOfSeed } from '../../check-scopes';
import { keptPrizesOf } from '../../dungeon-prizes';
import type { LocationKey } from '../../location-key';
import type { PartialOptionValues } from '../../options.type';

const keptLocationsOf = (seed: string, values: PartialOptionValues): ReadonlySet<LocationKey> =>
  new Set([...keptChecksOfSeed(seed, values), ...keptPrizesOf(values)]);

export { keptLocationsOf };
