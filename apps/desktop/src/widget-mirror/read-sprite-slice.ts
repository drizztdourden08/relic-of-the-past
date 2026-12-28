/* @layer renderer-app @kind logic */
import { getSpritesBase } from '@rotp/game-data';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import type { SpriteSlice } from './widget-mirror.type';

const readSpriteSlice = (): SpriteSlice => {
  const { romFile, available, revision } = useSpriteAvailabilityStore.getState();
  return { romFile, available, revision, base: getSpritesBase() };
};

export { readSpriteSlice };
