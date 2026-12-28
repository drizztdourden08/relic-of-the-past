/* @layer renderer-lib @kind logic */
import { subscribeSessionStore } from '@app/game/randomizer-client';
import { onCompletedChecksChanged, onInventoryChanged } from '@app/game/tracker';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useDeliveryQueueStore } from '@app/stores/delivery-queue-store';
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { useDialogStore } from '@app/stores/dialog-store';
import { useGameFitStore } from '@app/stores/game-fit-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudCountdownStore } from '@app/stores/hud-countdown-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';
import { useShadowEditorStore } from '@app/stores/shadow-editor-store';
import { useTimerStore } from '@app/stores/timer-store';
import { useTitleSettingsStore } from '@app/stores/title-settings-store';
import { sliceSource } from '@app/widget-mirror/slice-source';
import { noticeBook } from '../books/notice-book';
import { toastBook } from '../books/toast-book';
import { streamPulse } from '../pulse/stream-pulse';
import { readStreamDialog } from '../readers/read-stream-dialog';
import { readStreamHud } from '../readers/read-stream-hud';
import { readStreamInput } from '../readers/read-stream-input';
import { readStreamMusic } from '../readers/read-stream-music';
import { readStreamNotices } from '../readers/read-stream-notices';
import { readStreamOverlays } from '../readers/read-stream-overlays';
import { readStreamPicture } from '../readers/read-stream-picture';
import { readStreamSession } from '../readers/read-stream-session';
import { readStreamTimer } from '../readers/read-stream-timer';
import { readStreamTracker } from '../readers/read-stream-tracker';
import { readStreamViewport } from '../readers/read-stream-viewport';
import { watchGameEvents } from './watch-game-events';
import { watchLocation } from './watch-location';
import type { SliceSources } from '../stream-feed.type';

const sliceSources: SliceSources = {
  picture: sliceSource(readStreamPicture, [
    useGameFitStore.subscribe, useShadowEditorStore.subscribe, watchGameEvents.resize, streamPulse.slow,
  ]),
  viewport: sliceSource(readStreamViewport, [streamPulse.beat]),
  overlays: sliceSource(readStreamOverlays, [
    useGameUIStore.subscribe, usePauseMenuStore.subscribe, useLayoutMenuStore.subscribe,
    useDialogSettingsStore.subscribe, useTitleSettingsStore.subscribe, useDeliveryQueueStore.subscribe,
    watchGameEvents.pause, watchLocation, toastBook.watch,
  ]),
  hud: sliceSource(readStreamHud, [
    useGameUIStore.subscribe, useHudLayoutStore.subscribe, useControlSchemeStore.subscribe,
    useHudCountdownStore.subscribe,
  ]),
  dialog: sliceSource(readStreamDialog, [useDialogStore.subscribe]),
  notices: sliceSource(readStreamNotices, [noticeBook.watch]),
  timer: sliceSource(readStreamTimer, [useTimerStore.subscribe]),
  tracker: sliceSource(readStreamTracker, [onInventoryChanged, onCompletedChecksChanged, subscribeSessionStore]),
  input: sliceSource(readStreamInput, [watchGameEvents.input]),
  music: sliceSource(readStreamMusic, [streamPulse.slow]),
  session: sliceSource(readStreamSession, [subscribeSessionStore]),
};

export { sliceSources };
