/* @layer renderer-lib @kind logic */
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';

const effectsRest = (): boolean => usePictureSwipeStore.getState().hasRest;

export { effectsRest };
