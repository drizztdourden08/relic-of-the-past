/* @layer shared-game @kind logic */
import { START_SPOT_PREFIX } from './start-spots.constants';
import type { LocationKey } from '../location-key.type';

const isStartSpot = (key: LocationKey): boolean => key.startsWith(START_SPOT_PREFIX);

export { isStartSpot };
