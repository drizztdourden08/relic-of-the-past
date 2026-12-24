/* @layer renderer-app @kind types */
import type { DevCore, Facing, Point } from '@rotp/game-core';
import type { LiveScreen } from './hand-play.type';

interface PlaceRequest {
  core: DevCore;
  live: LiveScreen;
  point: Point;
  facing?: Facing;
  flags?: number;
}

export type { PlaceRequest };
