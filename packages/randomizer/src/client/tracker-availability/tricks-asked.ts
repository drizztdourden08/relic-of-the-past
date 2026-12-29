/* @layer bridge-wasm @kind logic */
import type { CheckId } from '@rotp/game-data';
import { placementWithTricks } from './placement-with-tricks';
import { trackerReading } from './tracker-reading';
import type { TrackerReadingRequest } from './tracker-availability.type';
import type { LogicTrickId } from '../../world/tricks';

const reachableWith = (request: TrackerReadingRequest) => (tricks: readonly LogicTrickId[]): ReadonlySet<CheckId> => {
  const { statuses } = trackerReading({ ...request, placement: placementWithTricks(request.placement, tricks) });
  return new Set([...statuses].flatMap(([id, status]) => (status === 'reachable' ? [id] : [])));
};

const tricksAsked = (request: TrackerReadingRequest): ReadonlyMap<CheckId, readonly LogicTrickId[]> => {
  const { tricks = [] } = request.placement;
  if (tricks.length === 0) return new Map();
  const reachable = reachableWith(request);
  const plain = reachable([]);
  const asking = [...reachable(tricks)].filter((id) => !plain.has(id));
  if (asking.length === 0) return new Map();
  const without = tricks.map((trick) => ({ trick, open: reachable(tricks.filter((other) => other !== trick)) }));
  return new Map(asking.map((id) => {
    const needed = without.filter(({ open }) => !open.has(id)).map(({ trick }) => trick);
    return [id, needed.length > 0 ? needed : tricks.filter((trick) => reachable([trick]).has(id)).slice(0, 1)];
  }));
};

export { tricksAsked };
