/* @layer shared-game @kind constants */
import { PENDANTS } from './prize-choices.constants';
import { PRIZE_PLACES } from './prize-places.constants';
import type { LocationKey } from '../location-key';

const PENDANT_SLOTS: ReadonlySet<LocationKey> = new Set(PRIZE_PLACES.filter(({ original }) => PENDANTS.has(original)).map(({ slot }) => slot));

export { PENDANT_SLOTS };
