/* @layer renderer-hud @kind logic */
import type { PadSpot } from '@app/input/pad-art';
import { CLEAR_ROOM, EXIT_SHIFTS, GRAZE, LEVEL_STEP, LEVEL_TRIES } from './leader-points.constants';
import type { LeaderExit, LeaderWay } from './leader-points.type';

const within = (value: number, from: number, to: number): number => Math.min(Math.max(value, Math.min(from, to)), Math.max(from, to));

const isStraightFree = ({ x, y }: PadSpot, side: number, others: readonly PadSpot[]): boolean => others.every((other) =>
  (other.x - x) * side < 0 || Math.abs(other.y - y) >= other.r - GRAZE);

const isFree = ({ x, level }: LeaderExit, spot: PadSpot, side: number, others: readonly PadSpot[]): boolean => others.every((other) => {
  const across = Math.hypot(other.x - (side > 0 ? Math.max(other.x, x) : Math.min(other.x, x)), other.y - level);
  const down = Math.hypot(other.x - x, other.y - within(other.y, spot.y, level));
  return across >= other.r + CLEAR_ROOM && down >= other.r + CLEAR_ROOM;
});

const leaderExit = (spot: PadSpot, { side, toward }: LeaderWay, others: readonly PadSpot[]): LeaderExit => {
  const straight = { x: spot.x, level: spot.y };
  if (isStraightFree(spot, side, others)) return straight;
  for (let step = 1; step < LEVEL_TRIES; step += 1) {
    const away = (spot.r + step * LEVEL_STEP) * toward;
    const exits = [spot.y + away, spot.y - away].flatMap((level) => EXIT_SHIFTS.map((shift) => ({ x: spot.x + side * shift * spot.r, level })));
    const free = exits.find((exit) => isFree(exit, spot, side, others));
    if (free) return free;
  }
  return straight;
};

export { leaderExit };
