/* @layer bridge-wasm @kind logic */
import { readPlacement } from '../../placement-availability';
import { completedLocationKeys } from '../check-names';
import { actsInEffect } from './acts-in-effect';
import { checkStatusesOf } from './check-statuses-of';
import { heldMarksOf } from './held-marks-of';
import type { TrackerReading, TrackerReadingRequest } from './tracker-availability.type';

const trackerReading = (request: TrackerReadingRequest): TrackerReading => {
  const {
    placement, completedChecks, checks, firedLocationKeys = new Set(), darkRoomsNeedLight = true,
    heldItemIds, bigKeyDoors = true, smallKeyDoors = true,
  } = request;
  const completedLocations = completedLocationKeys(completedChecks, firedLocationKeys);
  const heldItems = [...(heldItemIds ?? []), ...heldMarksOf(request)];
  const reading = readPlacement({
    placement, completedLocations, completedCheckIds: actsInEffect(completedChecks, heldItemIds), heldItems,
    darkRoomsNeedLight, bigKeyDoors, smallKeyDoors,
  });
  return checkStatusesOf(reading, { checks, completedChecks, completedLocations });
};

export { trackerReading };
