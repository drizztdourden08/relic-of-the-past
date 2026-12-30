/* @layer bridge-wasm @kind logic */
import { checkIdOfLocation, virtualCheckIdOf } from '@rotp/randomizer';
import type { LocationKey } from '@rotp/randomizer';

const checkOfLocation = (location: LocationKey): string => checkIdOfLocation(location) ?? virtualCheckIdOf(location);

export { checkOfLocation };
