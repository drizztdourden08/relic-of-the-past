/* @layer renderer-stores @kind logic */
import { useSpritePacksStore } from './useSpritePacksStore';

const markSpritePacksChanged = (): void => { useSpritePacksStore.getState().markChanged(); };

export { markSpritePacksChanged };
