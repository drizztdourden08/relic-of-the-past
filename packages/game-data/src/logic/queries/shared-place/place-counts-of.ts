/* @layer shared-game @kind logic */
import type { CheckRecord } from '../../../data';
import type { CheckStatus } from '../../check-status.type';
import { sharedPlaceOf } from './shared-place-of';
import type { PlaceCount, PlaceCounts, SharedPlaceKey } from './shared-place.type';

const countOf = (statuses: readonly CheckStatus[]): PlaceCount => {
  const total = statuses.length;
  const done = statuses.filter((status) => status === 'completed').length;
  if (done === total) return { done, total, status: 'completed' };
  return { done, total, status: statuses.includes('reachable') ? 'reachable' : 'blocked' };
};

const placeCountsOf = (checks: readonly CheckRecord[], statuses: ReadonlyMap<string, CheckStatus>): PlaceCounts => {
  const byPlace = new Map<SharedPlaceKey, CheckStatus[]>();
  for (const check of checks) {
    const place = sharedPlaceOf(check);
    if (place === undefined) continue;
    byPlace.set(place, [...(byPlace.get(place) ?? []), statuses.get(check.id) ?? 'blocked']);
  }
  return new Map([...byPlace].filter(([, held]) => held.length > 1).map(([place, held]) => [place, countOf(held)]));
};

export { placeCountsOf };
