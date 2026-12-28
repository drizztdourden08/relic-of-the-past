/* @layer bridge-wasm @kind logic */
import { useGameUIStore } from '../../stores/game-ui-store';
import { onSaveSwap } from '../randomizer-client/file-in-play';
import { acquiredState } from './acquired-state';
import { noteItems } from './note-items';

const followItems = (profileId: string | null): void => {
  acquiredState.unfollow?.();
  Object.assign(acquiredState, { profileId, record: null, opened: false, settle: true, unfollow: null });
  if (!profileId) return;
  const stopSwaps = onSaveSwap(() => { acquiredState.settle = true; });
  const stopItems = useGameUIStore.subscribe((now, before) => {
    if (acquiredState.settle || now.inventory !== before.inventory) noteItems(now);
  });
  acquiredState.unfollow = () => {
    stopSwaps();
    stopItems();
  };
};

export { followItems };
