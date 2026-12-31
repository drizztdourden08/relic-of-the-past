/* @layer bridge-wasm @kind logic */
import { trackerState } from '@rotp/navigation';
import { giftsAfterStart } from './gifts-after-start';
import { giftsInSave } from './gifts-in-save';
import { serverGiftsState } from './server-gifts-state';

const announceGifts = (): void => {
  const { length } = giftsInSave();
  trackerState.gifts = giftsAfterStart();
  if (length === serverGiftsState.counted) return;
  serverGiftsState.counted = length;
  for (const listener of serverGiftsState.listeners) listener();
};

export { announceGifts };
