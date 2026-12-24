/* @layer renderer-app @kind types */
import type { DevCore, Facing, Point } from '@rotp/game-core';
import type { LiveScreen, Pad } from './hand-play.type';

interface MoveRequest {
  core: DevCore;
  pad: Pad;
  live: LiveScreen;
  point: Point;
  place: boolean;
  facing?: Facing;
}

export type { MoveRequest };
