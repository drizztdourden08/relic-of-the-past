/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { streamerModeOn } from '@app/hooks/streamer-mode-on';
import { useDeliveryQueueStore } from '@app/stores/delivery-queue-store';
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';
import { useShownSavesStore } from '@app/stores/shown-saves-store';
import { useTitleSettingsStore } from '@app/stores/title-settings-store';
import { pauseNow } from './pause-now';
import { readStreamLocation } from './read-stream-location';
import { readStreamToasts } from './read-stream-toasts';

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
    toasts: readStreamToasts(),
    saves: useShownSavesStore.getState().shown,
    streamerPanel: streamerModeOn(),
  };
};

export { readStreamOverlays };
