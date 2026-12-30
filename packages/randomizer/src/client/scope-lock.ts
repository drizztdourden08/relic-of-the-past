/* @layer bridge-wasm @kind logic */
import { KEY_DROP_LOCATIONS, PRIZE_LOCATIONS } from '../world/scope-tables';
import { isScopeLocked } from './is-scope-locked';
import type { LocationKey } from '../world/location-key';
import type { ScopeFlags } from './scope-lock.type';

const isLockedVanilla = (location: LocationKey, flags: ScopeFlags): boolean =>
  (!flags.shufflePrizes && PRIZE_LOCATIONS.has(location))
  || (!flags.keyDropShuffle && KEY_DROP_LOCATIONS.has(location))
  || flags.keptLocations?.has(location) === true
  || isScopeLocked(location, flags)
  || flags.capacityLockedLocations?.has(location) === true
  || flags.pondLockedItems?.has(location) === true;

export { isLockedVanilla };
export type { ScopeFlags } from './scope-lock.type';
