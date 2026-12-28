/* @layer renderer-lib @kind logic */
import type { PauseOverlay, StreamSlices } from '@rotp/stream-views';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { useDeliveryQueueStore } from '@app/stores/delivery-queue-store';
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';
import { useTitleSettingsStore } from '@app/stores/title-settings-store';
import { toastBook } from '../books/toast-book';
import { MANUAL_PAUSE } from '../stream-feed.constants';
import { readStreamLocation } from './read-stream-location';

const pauseNow = (): PauseOverlay => {
  const { isPaused, controllerName } = getInputManager().pauseManager;
  if (!isPaused) return 'none';
  return controllerName === '' || controllerName === MANUAL_PAUSE ? 'manual' : 'controller';
};

const readStreamOverlays = (): StreamSlices['overlays'] => {
  const queue = useDeliveryQueueStore.getState();
  return {
    gameMode: useGameUIStore.getState().mode,
    pause: pauseNow(),
    pauseMenu: usePauseMenuStore.getState().open,
    quickMenu: useLayoutMenuStore.getState().quickOpen,
    dialogBox: useDialogSettingsStore.getState().box,
    titleScreen: useTitleSettingsStore.getState().screen,
    location: readStreamLocation(),
    deliveryQueue: queue.pending.length + (queue.delivering === null ? 0 : 1),
    toasts: toastBook.current(),
  };
};

export { readStreamOverlays };
