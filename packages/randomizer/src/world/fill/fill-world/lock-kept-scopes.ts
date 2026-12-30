/* @layer shared-game @kind logic */
import { NPC_SCOPE_LOCATIONS, WORLD_ITEM_SCOPE_LOCATIONS } from '../../scope-tables';
import type { LocationKey } from '../../location-key';

const lockKeptScopes = (kept: ReadonlySet<LocationKey>, into: Set<LocationKey>): void => {
  for (const location of kept) {
    if (NPC_SCOPE_LOCATIONS.has(location) || WORLD_ITEM_SCOPE_LOCATIONS.has(location)) into.add(location);
  }
};

export { lockKeptScopes };
