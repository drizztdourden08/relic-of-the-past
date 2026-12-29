/* @layer renderer-lib @kind logic */
import type { MapSave } from '@rotp/game-data';
import type { WorldMapSide } from '@rotp/game-core';
import { SCREENS, FULL } from './hidden-screens.constants';

const hiddenScreens = (save: MapSave, side: WorldMapSide, hides: boolean): Uint8Array => {
  const first = side === 'dark' ? SCREENS : 0;
  return Uint8Array.from({ length: SCREENS }, (_, screen) => (hides && !save.isScreenVisited(first + screen) ? FULL : 0));
};

export { hiddenScreens };
