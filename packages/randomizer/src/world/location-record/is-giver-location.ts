/* @layer shared-game @kind logic */
import { getCheck } from '@rotp/game-data';
import type { LocationKey } from '../location-key';
import { checkIdOfLocation } from './check-id-of-location';
import { GIVER_KINDS } from './giver-kinds.constants';

const isGiverLocation = (location: LocationKey): boolean => {
  const checkId = checkIdOfLocation(location);
  return checkId === undefined || GIVER_KINDS.has(getCheck(checkId).kind);
};

export { isGiverLocation };
