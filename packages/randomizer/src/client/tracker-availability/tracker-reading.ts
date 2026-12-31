/* @layer bridge-wasm @kind logic */
import { readPlacement } from '../../placement-availability';
import { completedLocationKeys } from '../check-names';
import { checkStatusesOf } from './check-statuses-of';
import { readRequestOf } from './read-request-of';
import type { TrackerReading, TrackerReadingRequest } from './tracker-availability.type';

const trackerReading = (request: TrackerReadingRequest): TrackerReading => {
  const { completedChecks, checks, firedLocationKeys = new Set() } = request;
  const completedLocations = completedLocationKeys(completedChecks, firedLocationKeys);
  const reading = readPlacement(readRequestOf(request, completedLocations));
  return checkStatusesOf(reading, { checks, completedChecks, completedLocations });
};

export { trackerReading };
