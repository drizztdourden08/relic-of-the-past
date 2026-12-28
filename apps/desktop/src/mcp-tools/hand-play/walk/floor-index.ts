/* @layer renderer-app @kind logic */
import type { WalkFloor } from '@rotp/game-core';
import type { FloorName } from './walk.type';

const floorIndex = (floor: FloorName | null | undefined): WalkFloor | undefined => {
  if (floor === 'upper') return 0;
  return floor === 'lower' ? 1 : undefined;
};

export { floorIndex };
