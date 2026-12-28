/* @layer renderer-app @kind logic */
import type { DevCore, Point } from '@rotp/game-core';
import { nearNode } from '@rotp/navigation';
import { TILE_PX } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { groundNow } from './walk/ground-now';

const canWalkBack = (core: DevCore, live: LiveScreen, home: Point): boolean => {
  const ground = groundNow(core, live);
  return ground !== null && (nearNode(ground, home)?.distance ?? TILE_PX + 1) <= TILE_PX;
};

export { canWalkBack };
