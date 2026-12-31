/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import type { LocationKey } from '../../world/location-key';
import { locationKeyOfCheck } from '../../world/location-record';
import { VIRTUAL_PREFIX, virtualLocationOf } from '../virtual-locations';

const locationOfRow = (id: CheckId): LocationKey => (id.startsWith(VIRTUAL_PREFIX) ? virtualLocationOf(id) : locationKeyOfCheck(id));

export { locationOfRow };
