/* @layer bridge-wasm @kind logic */
import { giftsInSave } from './gifts-in-save';
import { serverGiftsState } from './server-gifts-state';

const announceGifts = (): void => {
  const { length } = giftsInSave();
  if (length === serverGiftsState.counted) return;
  serverGiftsState.counted = length;
  for (const listener of serverGiftsState.listeners) listener();
};

export { announceGifts };
