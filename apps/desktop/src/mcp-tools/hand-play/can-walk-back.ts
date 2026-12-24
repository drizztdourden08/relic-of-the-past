/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { worldTile } from '@rotp/navigation';
import type { LiveScreen } from './hand-play.type';
import { walkField } from './walk-field';

const canWalkBack = (live: LiveScreen, from: Point, home: Point): boolean =>
  walkField(live, home).reaches(worldTile(live.ground.origin, from, live.ground.span));

export { canWalkBack };
