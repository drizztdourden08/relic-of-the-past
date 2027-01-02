/* @layer renderer-lib @kind logic */
import type { GroundWish } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { showsSlidingTrap } from '../environment-sprites/shows-sliding-trap';
import { partIsOn } from './part-is-on';

const groundWishNow = (): GroundWish => {
  const hasGrass = partIsOn('groundGrass'), settings = liveSettingsNow();
  return {
    parts: { hasGrass, hasStone: partIsOn('groundStone'), hasFloors: partIsOn('groundFloors'), hasWalls: partIsOn('groundWalls'), hasSpikes: partIsOn('groundSpikes') },
    isMoving: hasGrass && partIsOn('groundMoves'), hasShades: partIsOn('groundShades'), hasTraps: settings === null || showsSlidingTrap(settings),
  };
};

export { groundWishNow };
