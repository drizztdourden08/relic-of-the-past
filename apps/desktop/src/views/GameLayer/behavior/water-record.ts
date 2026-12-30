/* @layer renderer-components @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';

const waterRecord = (): 'recordAllWithEntries' | 'recordAllWading' => {
  const swims = liveSettingsNow()?.inRace === true || usePictureSwipeStore.getState().isMoving;
  return swims ? 'recordAllWithEntries' : 'recordAllWading';
};

export { waterRecord };
