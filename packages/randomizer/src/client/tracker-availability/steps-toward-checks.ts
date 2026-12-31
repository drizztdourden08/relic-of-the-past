/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { stateOfPlacement } from '../../placement-availability';
import { placesAfterStep } from '../../world/events/places-after-step';
import { stepsInReach } from '../../world/events/steps-in-reach';
import type { LocationKey } from '../../world/location-key';
import { completedLocationKeys } from '../check-names';
import { locationOfRow } from './location-of-row';
import { readRequestOf } from './read-request-of';
import type { TrackerReadingRequest } from './tracker-availability.type';

const stepsTowardChecks = (request: TrackerReadingRequest): ReadonlyMap<CheckId, readonly CheckId[]> => {
  const { checks, completedChecks, firedLocationKeys = new Set() } = request;
  const completed = completedLocationKeys(completedChecks, firedLocationKeys);
  const state = stateOfPlacement(readRequestOf(request, completed));
  const steps = state === null ? [] : stepsInReach(state);
  if (state === null || steps.length === 0) return new Map();
  const open = new Set(steps);
  const opening = new Map<LocationKey, CheckId[]>();
  for (const step of steps) {
    for (const place of placesAfterStep(state, step, open)) opening.set(place, [...(opening.get(place) ?? []), step]);
  }
  return new Map(checks.flatMap(({ id }) => {
    const place = locationOfRow(id);
    const found = completed.has(place) || completedChecks.has(id) ? undefined : opening.get(place);
    return found === undefined ? [] : [[id, found] as const];
  }));
};

export { stepsTowardChecks };
