/* @layer store-api @kind logic */
import { homeCacheSlot } from './home-cache-slot';

const invalidateHome = (): void => {
  homeCacheSlot.clear();
};

export { invalidateHome };
