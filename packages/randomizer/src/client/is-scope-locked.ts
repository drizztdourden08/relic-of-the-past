/* @layer bridge-wasm @kind logic */
import { NPC_SCOPE_LOCATIONS, WORLD_ITEM_SCOPE_LOCATIONS } from '../world/scope-tables';
import type { LocationKey } from '../world/location-key';
import type { ScopeFlags } from './scope-lock.type';

const isScopeLocked = (location: LocationKey, flags: ScopeFlags): boolean =>
  flags.pondPrizeSlots?.has(location) !== true && (
    (!flags.includeNpcChecks && NPC_SCOPE_LOCATIONS.has(location))
    || (!flags.includeWorldItems && WORLD_ITEM_SCOPE_LOCATIONS.has(location))
    || flags.npcLockedLocations?.has(location) === true
    || flags.worldLockedLocations?.has(location) === true);

export { isScopeLocked };
