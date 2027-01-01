/* @layer renderer-lib @kind logic */
import { useGameUIStore } from '@app/stores/game-ui-store';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';

const effectsRest = (): boolean => useGameUIStore.getState().mode === 'game_over' || usePictureSwipeStore.getState().hasRest;

export { effectsRest };
