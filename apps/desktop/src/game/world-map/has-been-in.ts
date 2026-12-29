/* @layer renderer-lib @kind logic */
import type { MapSave } from '@rotp/game-data';
import type { WorldMapSide } from '@rotp/game-core';
import { DARK_AREA } from './world-page.constants';

const hasBeenIn = (save: MapSave, side: WorldMapSide): boolean => {
  const first = side === 'dark' ? DARK_AREA : 0;
  return Array.from({ length: DARK_AREA }, (_, screen) => first + screen).some(save.isScreenVisited);
};

export { hasBeenIn };
