/* @layer shared-together @kind logic */
import type { PoseMessage } from '../message/message.type';
import { createPlaceMemory } from '../place/create-place-memory';
import { isScrolling } from '../place/is-scrolling';
import { POSE_FLAG } from '../pose/pose.constants';
import type { Pose } from '../pose/pose.type';
import { createClock } from './create-clock';
import { missAt, missOf, NO_MISS } from './fade-miss';
import { BUFFER_MS, KEEP_SNAPSHOTS, LOADING_MS, RESTART_MS, SILENT_MS } from './motion.constants';
import type { Snapshot, Track, TrackView } from './motion.type';
import { placeAt } from './place-at';
import type { Spot } from './place-at';
import { onWorld } from './signed-gap';

const isSettled = (pose: Pose): boolean => (pose.flags & (POSE_FLAG.firm | POSE_FLAG.busy)) !== 0 || isScrolling(pose);

const createTrack = (): Track => {
  let snapshots: Snapshot[] = [];
  let clock = createClock();
  let heardAt = -Infinity;
  let settledAt = -Infinity;
  const placesOf = createPlaceMemory();
  let miss = NO_MISS;

  const timeAt = (now: number): number => clock.read(now) - BUFFER_MS;

  const spotAt = (now: number): Spot | null => {
    const spot = placeAt(snapshots, timeAt(now));
    if (spot === null) return null;
    const rest = missAt(miss, now);
    return { ...spot, x: spot.x + rest.x, y: spot.y + rest.y };
  };

  const hear = ({ at, pose }: PoseMessage, now: number): void => {
    const newest = snapshots.at(-1)?.at ?? -Infinity;
    const isRestart = Math.abs(at - newest) > RESTART_MS;
    if (at <= newest && !isRestart) return;
    const before = isRestart ? null : spotAt(now);
    if (isRestart) {
      snapshots = [];
      clock = createClock();
    }
    clock.hear(at, now);
    heardAt = now;
    if (isSettled(pose)) settledAt = at;
    snapshots = [...snapshots, { at, pose }].slice(-KEEP_SNAPSHOTS);
    miss = missOf(before, placeAt(snapshots, timeAt(now)), now);
  };

  const view = (now: number): TrackView | null => {
    const spot = now - heardAt > SILENT_MS ? null : spotAt(now);
    if (spot === null) return null;
    const { pose } = spot.shown;
    const isLoading = !isSettled(pose) && timeAt(now) - settledAt > LOADING_MS;
    return { pose: { ...pose, x: onWorld(spot.x), y: onWorld(spot.y) }, places: placesOf(pose), isLoading };
  };

  return { hear, view };
};

export { createTrack };
