/* @layer renderer-lib @kind logic */
import { normalPlacement } from '@rotp/navigation';
import { checkLocationsOf, completedLocationKeys, locationKeyOfCheck } from '@rotp/randomizer';
import { firedLocations, getSessionState } from '@app/game/randomizer-client';
import { getCompletedChecks } from '@app/game/tracker';

const raceProgressNow = (): [number, number] => {
  const locations = checkLocationsOf(getSessionState().placement ?? normalPlacement());
  const taken = new Set<string>([
    ...completedLocationKeys([], firedLocations()),
    ...[...getCompletedChecks()].map((id) => locationKeyOfCheck(id)),
  ]);
  return [locations.filter((key) => taken.has(key)).length, locations.length];
};

export { raceProgressNow };
