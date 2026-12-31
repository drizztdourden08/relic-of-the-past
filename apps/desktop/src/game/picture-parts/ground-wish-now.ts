/* @layer renderer-lib @kind logic */
import type { GroundWish } from '@rotp/game-core';
import { partIsOn } from './part-is-on';

const groundWishNow = (): GroundWish => {
  const hasGrass = partIsOn('groundGrass');
  return {
    parts: { hasGrass, hasStone: partIsOn('groundStone'), hasFloors: partIsOn('groundFloors'), hasWalls: partIsOn('groundWalls'), hasSpikes: partIsOn('groundSpikes') },
    isMoving: hasGrass && partIsOn('groundMoves'), hasShades: partIsOn('groundShades'),
  };
};

export { groundWishNow };
