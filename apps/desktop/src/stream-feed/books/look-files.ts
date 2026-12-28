/* @layer renderer-lib @kind logic */
import type { LookFiles } from '@rotp/stream-views';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import { NO_LOOK_FILES } from '../stream-feed.constants';
import type { Stop, Watch } from '../stream-feed.type';
import { loadLookFiles } from './load-look-files';

const occasionNow = (): string => JSON.stringify([
  useSpriteAvailabilityStore.getState().romFile,
  useSpriteAvailabilityStore.getState().revision,
  useHudLayoutStore.getState().layoutId,
  usePauseMenuStore.getState().open,
  useGameUIStore.getState().mode === 'title',
]);

const createLookFiles = (): { current: () => LookFiles; watch: Watch } => {
  const listeners = new Set<() => void>();
  const state: { files: LookFiles; occasion: string; stops: Stop[] } = { files: NO_LOOK_FILES, occasion: '', stops: [] };
  const refresh = (): void => {
    const occasion = occasionNow();
    if (occasion === state.occasion) return;
    state.occasion = occasion;
    void loadLookFiles().then((files) => {
      if (state.occasion !== occasion) return;
      state.files = files;
      listeners.forEach((listener) => listener());
    });
  };
  const close = (): void => {
    state.stops.forEach((stop) => stop());
    state.stops = [];
    state.files = NO_LOOK_FILES;
    state.occasion = '';
  };
  return {
    current: () => state.files,
    watch: (listener) => {
      listeners.add(listener);
      if (listeners.size === 1) {
        state.stops = [useSpriteAvailabilityStore, useHudLayoutStore, usePauseMenuStore, useGameUIStore]
          .map((store) => store.subscribe(refresh));
        refresh();
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) close();
      };
    },
  };
};

const lookFiles = createLookFiles();

export { lookFiles };
