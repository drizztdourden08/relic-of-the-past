/* @layer renderer-lib @kind logic */
import { getGameState } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';
import { hasImprovements } from './has-improvements';

const swapPicture = (): void => {
  const settings = liveSettingsNow();
  if (getGameState().status !== 'running' || !settings) return;
  const { target, turn, sayNothingOn } = usePictureSwipeStore.getState();
  if (target === 'improved' && !hasImprovements(settings)) sayNothingOn();
  else turn();
};

export { swapPicture };
