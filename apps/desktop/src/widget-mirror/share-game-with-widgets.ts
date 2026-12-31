/* @layer renderer-app @kind logic */
import { shareWithWidgets } from '@drizztdourden08/brock-react';
import type { SharedStore } from '@drizztdourden08/brock-react';
import { checkSignal } from '@drizztdourden08/brock-randomizer/session';
import { subscribeGameState } from '@rotp/game-core';
import { onActiveNamesChanged } from '@app/game/record-text/on-active-names-changed';
import { onFiredLocation, subscribeSessionStore } from '@app/game/randomizer-client';
import { onGiftsChanged } from '@app/game/randomizer-client/server-gifts';
import { onCompletedChecksChanged, onEventStatusChanged, onInventoryChanged } from '@app/game/tracker';
import { useBottleMarksStore } from '@app/stores/bottle-marks-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useLeftOpenStore } from '@app/stores/left-open-store';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import type { PathGuideShown } from '@app/stores/path-guide-store';
import { useToldStore } from '@app/stores/told-store';
import type { ToldFacts } from '@app/stores/told-store';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import { readNamesSlice } from './read-names-slice';
import { readSessionSlice } from './read-session-slice';
import { readSpriteSlice } from './read-sprite-slice';
import { readTrackerSlice } from './read-tracker-slice';
import { sliceSource } from './slice-source';
import { steadySlice } from './steady-slice';
import { MIRROR_SLICE } from './widget-mirror.constants';
import type { NamesSlice, SessionSlice, SpriteSlice, TrackerSlice } from './widget-mirror.type';

const sessionSource = (): SharedStore<SessionSlice> => sliceSource(readSessionSlice, [
  subscribeSessionStore, useHudSettingsStore.subscribe, useSpriteAvailabilityStore.subscribe,
]);

const trackerSource = (): SharedStore<TrackerSlice> => sliceSource(readTrackerSlice, [
  onInventoryChanged, onCompletedChecksChanged, onEventStatusChanged, onFiredLocation, onGiftsChanged,
  subscribeSessionStore, subscribeGameState, checkSignal.subscribe, useLeftOpenStore.subscribe,
  useBottleMarksStore.subscribe,
]);

const shareGameWithWidgets = (): void => {
  shareWithWidgets(sliceSource(readSpriteSlice, [useSpriteAvailabilityStore.subscribe]), {
    kind: MIRROR_SLICE.sprites, pick: (state: SpriteSlice) => state,
  });
  shareWithWidgets(sliceSource(readNamesSlice, [onActiveNamesChanged, onCompletedChecksChanged, subscribeSessionStore]), {
    kind: MIRROR_SLICE.names, pick: (state: NamesSlice) => state,
  });
  shareWithWidgets(sessionSource(), { kind: MIRROR_SLICE.session, pick: (state: SessionSlice) => state });
  shareWithWidgets(trackerSource(), { kind: MIRROR_SLICE.tracker, pick: steadySlice<TrackerSlice>() });
  shareWithWidgets(usePathGuideStore, {
    kind: MIRROR_SLICE.path,
    pick: ({ target, tricks, news, screens, palace, trick, landing, hiddenBy, step, hasWay }): PathGuideShown => (
      { target, tricks, news, screens, palace, trick, landing, hiddenBy, step, hasWay }),
  });
  shareWithWidgets(useToldStore, {
    kind: MIRROR_SLICE.told, pick: ({ named, kinds, looks, isFinished }): ToldFacts => ({ named, kinds, looks, isFinished }),
  });
};

export { shareGameWithWidgets };
