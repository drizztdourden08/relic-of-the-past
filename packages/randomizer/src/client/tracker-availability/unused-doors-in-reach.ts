/* @layer bridge-wasm @kind logic */
import { stateOfPlacement } from '../../placement-availability';
import type { EntranceId } from '../../world/entrances';
import { doorIsInReach } from '../../world/entrances/door-is-in-reach';
import { completedLocationKeys } from '../check-names';
import { readRequestOf } from './read-request-of';
import type { HoldingsRequest } from './tracker-availability.type';

const unusedDoorsInReach = (request: HoldingsRequest): readonly EntranceId[] => {
  const { placement: { entrances = [] }, completedChecks, firedLocationKeys = new Set() } = request;
  const unused = entrances.filter(({ isUnknown }) => isUnknown === true).map(({ door }) => door);
  if (unused.length === 0) return [];
  const state = stateOfPlacement(readRequestOf(request, completedLocationKeys(completedChecks, firedLocationKeys)));
  return state === null ? [] : unused.filter((door) => doorIsInReach(state, door));
};

export { unusedDoorsInReach };
