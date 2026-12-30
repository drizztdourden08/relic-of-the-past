/* @layer renderer-components @kind logic */
import type { WaterParts, WaterScene } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';
import type { WaterRecord } from './useHdWater.type';

const waterRecord = ({ wake }: WaterParts, scene: WaterScene | null): WaterRecord => {
  const isOriginalPose = !wake || scene?.shown.hasWake === false || liveSettingsNow()?.inRace === true || usePictureSwipeStore.getState().isMoving;
  return isOriginalPose ? 'recordAllWithEntries' : 'recordAllWading';
};

export { waterRecord };
