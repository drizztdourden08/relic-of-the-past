/* @layer renderer-lib @kind logic */
import { onFiredLocation, subscribeSessionStore } from '@app/game/randomizer-client';
import { onActiveNamesChanged } from '@app/game/record-text/on-active-names-changed';
import { onCompletedChecksChanged, onInventoryChanged } from '@app/game/tracker';
import { inputDisplaySource } from '@app/input-display/input-display-source';
import { gameI18n } from '@app/shell/game-locale';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useDeliveryQueueStore } from '@app/stores/delivery-queue-store';
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { useDialogStore } from '@app/stores/dialog-store';
import { useGameFitStore } from '@app/stores/game-fit-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useDayClockStore } from '@app/stores/day-clock-store';
import { useHudCountdownStore } from '@app/stores/hud-countdown-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';
import { useRunStore } from '@app/stores/run-store';
import { useShownSavesStore } from '@app/stores/shown-saves-store';
import { useShownToastsStore } from '@app/stores/shown-toasts-store';
import { useToldStore } from '@app/stores/told-store';
import { useTitleSettingsStore } from '@app/stores/title-settings-store';
import { watchStores } from '@app/stream-stores';
import { sliceSource } from '@app/widget-mirror/slice-source';
import { lookFiles } from '../books/look-files';
import { itemBook } from '../books/item-book';
import { noticeBook } from '../books/notice-book';
import { seedBook } from '../books/seed-book';
import { streamPulse } from '../pulse/stream-pulse';
import { readStreamDialog } from '../readers/read-stream-dialog';
import { readStreamHud } from '../readers/read-stream-hud';
import { readStreamInput } from '../readers/read-stream-input';
import { readStreamLook } from '../readers/read-stream-look';
import { readStreamMapping } from '../readers/read-stream-mapping';
import { readStreamMenus } from '../readers/read-stream-menus';
import { readStreamMusic } from '../readers/read-stream-music';
import { readStreamNavigation } from '../readers/read-stream-navigation';
import { readStreamNotices } from '../readers/read-stream-notices';
import { readStreamOverlays } from '../readers/read-stream-overlays';
import { readStreamPicture } from '../readers/read-stream-picture';
import { readStreamRun } from '../readers/read-stream-run';
import { readStreamSeed } from '../readers/read-stream-seed';
import { readStreamSession } from '../readers/read-stream-session';
import { readStreamTimer } from '../readers/read-stream-timer';
import { readStreamTracker } from '../readers/read-stream-tracker';
import { readStreamViewport } from '../readers/read-stream-viewport';
import { watchGameEvents } from './watch-game-events';
import { watchLocation } from './watch-location';
import type { SliceSources } from '../stream-feed.type';

const sliceSources: SliceSources = {
  picture: sliceSource(readStreamPicture, [
    useGameFitStore.subscribe, usePictureSwipeStore.subscribe, watchGameEvents.resize, streamPulse.slow,
  ]),
  viewport: sliceSource(readStreamViewport, [streamPulse.beat]),
  overlays: sliceSource(readStreamOverlays, [
    useGameUIStore.subscribe, usePauseMenuStore.subscribe, useLayoutMenuStore.subscribe,
    useDialogSettingsStore.subscribe, useTitleSettingsStore.subscribe, useDeliveryQueueStore.subscribe,
    watchGameEvents.pause, watchLocation, useShownToastsStore.subscribe,
    useShownSavesStore.subscribe, useHudSettingsStore.subscribe,
  ]),
  hud: sliceSource(readStreamHud, [
    useGameUIStore.subscribe, useHudLayoutStore.subscribe, useControlSchemeStore.subscribe,
    useHudCountdownStore.subscribe, useDayClockStore.subscribe, watchGameEvents.profile,
  ]),
  look: sliceSource(readStreamLook, [
    watchStores('look'), lookFiles.watch, useShownSavesStore.subscribe, useDialogStore.subscribe, onActiveNamesChanged, gameI18n.subscribe,
    watchGameEvents.profile, onCompletedChecksChanged, subscribeSessionStore, useControlSchemeStore.subscribe,
  ]),
  menus: sliceSource(readStreamMenus, [
    watchStores('menus'), useHudLayoutStore.subscribe, watchGameEvents.pause, watchGameEvents.profile, streamPulse.beat,
  ]),
  navigation: sliceSource(readStreamNavigation, [watchStores('navigation'), useHudSettingsStore.subscribe]),
  dialog: sliceSource(readStreamDialog, [useDialogStore.subscribe]),
  notices: sliceSource(readStreamNotices, [noticeBook.watch, itemBook.watch, useHudSettingsStore.subscribe]),
  timer: sliceSource(readStreamTimer, [useRunStore.subscribe, watchGameEvents.pause, streamPulse.slow]),
  run: sliceSource(readStreamRun, [useRunStore.subscribe, useHudSettingsStore.subscribe, gameI18n.subscribe]),
  seed: sliceSource(readStreamSeed, [seedBook.watch, useHudSettingsStore.subscribe, gameI18n.subscribe]),
  tracker: sliceSource(readStreamTracker, [
    onInventoryChanged, onCompletedChecksChanged, onFiredLocation, subscribeSessionStore, useHudSettingsStore.subscribe, gameI18n.subscribe,
    useToldStore.subscribe,
  ]),
  input: sliceSource(readStreamInput, [inputDisplaySource.subscribe]),
  mapping: sliceSource(readStreamMapping, [inputDisplaySource.subscribe]),
  music: sliceSource(readStreamMusic, [streamPulse.slow]),
  session: sliceSource(readStreamSession, [subscribeSessionStore]),
};

export { sliceSources };
