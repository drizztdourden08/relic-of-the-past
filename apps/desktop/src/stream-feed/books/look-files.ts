/* @layer renderer-lib @kind logic */
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import { NO_LOOK_FILES } from '../stream-feed.constants';
import { createOccasionBook } from './create-occasion-book';
import { loadLookFiles } from './load-look-files';

const occasionNow = (): string => JSON.stringify([
  useSpriteAvailabilityStore.getState().romFile,
  useSpriteAvailabilityStore.getState().revision,
  useHudLayoutStore.getState().layoutId,
  usePauseMenuStore.getState().open,
  useGameUIStore.getState().mode === 'title',
]);

const lookFiles = createOccasionBook({
  atRest: NO_LOOK_FILES,
  occasionNow,
  load: loadLookFiles,
  sources: [
    (listener) => useSpriteAvailabilityStore.subscribe(listener),
    (listener) => useHudLayoutStore.subscribe(listener),
    (listener) => usePauseMenuStore.subscribe(listener),
    (listener) => useGameUIStore.subscribe(listener),
  ],
});

export { lookFiles };
