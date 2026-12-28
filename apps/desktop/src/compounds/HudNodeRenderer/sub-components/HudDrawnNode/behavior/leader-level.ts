/* @layer renderer-hud @kind logic */
import type { PadSpot } from '@app/input/pad-art';
import { CLEAR_ROOM, LEVEL_STEP, LEVEL_TRIES } from './leader-points.constants';

const within = (value: number, from: number, to: number): number => Math.min(Math.max(value, Math.min(from, to)), Math.max(from, to));

const isFree = (level: number, spot: PadSpot, side: number, others: readonly PadSpot[]): boolean => others.every(({ x, y, r }) => {
  const across = Math.hypot(x - (side > 0 ? Math.max(x, spot.x) : Math.min(x, spot.x)), y - level);
  const down = Math.hypot(x - spot.x, y - within(y, spot.y, level));
  return across >= r + CLEAR_ROOM && (level === spot.y || down >= r + CLEAR_ROOM);
});

const leaderLevel = (spot: PadSpot, toRight: boolean, others: readonly PadSpot[]): number => {
  for (let step = 0; step < LEVEL_TRIES; step += 1) {
    const away = step === 0 ? 0 : spot.r + step * LEVEL_STEP;
    const level = [spot.y + away, spot.y - away].find((candidate) => isFree(candidate, spot, toRight ? 1 : -1, others));
    if (level !== undefined) return level;
  }
  return spot.y;
};

export { leaderLevel };
