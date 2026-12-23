/* @layer renderer-app @kind logic */
import type { DevCore, Facing, Point } from '@rotp/game-core';
import { SETTLE_FRAMES } from './hand-play.constants';
import type { LiveScreen, MoveOutcome, Pad } from './hand-play.type';
import { placeOnScreen } from './place-on-screen';
import { walkToPoint } from './walk-to-point';

interface MoveRequest {
  core: DevCore;
  pad: Pad;
  live: LiveScreen;
  point: Point;
  place: boolean;
  facing?: Facing;
}

const moveToPoint = async ({ core, pad, live, point, place, facing }: MoveRequest): Promise<MoveOutcome> => {
  const walk = await walkToPoint(core, pad, live, point);
  if (walk.reason === 'arrived') return { method: 'walked', walk };
  const walkable = walk.reason === 'no-path' || walk.reason === 'blocked' || walk.reason === 'frame-limit';
  if (!place || !walkable) return { method: 'missed', walk };
  const placeRefusal = placeOnScreen(core, live, point, facing);
  if (placeRefusal) return { method: 'missed', walk, placeRefusal };
  await pad.hold(0, SETTLE_FRAMES);
  return { method: 'placed', walk };
};

export { moveToPoint };
export type { MoveRequest };
